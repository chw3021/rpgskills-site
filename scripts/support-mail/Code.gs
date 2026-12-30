// Standalone, private Apps Script. Never deploy as a public web app.
const MAIL_ROOT = 'https://rpgskills-fa855-default-rtdb.asia-southeast1.firebasedatabase.app/hubSupport/mail';
const SITE = 'https://chw3021.github.io/';
const HANDLER = 'deliverSupportMail';

function installSupportMail() {
  if (!Session.getEffectiveUser().getEmail()) throw new Error('Missing operator');
  pending_('incoming');
  pending_('replies');
  const running = ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === HANDLER);
  if (!running.length) ScriptApp.newTrigger(HANDLER).timeBased().everyMinutes(5).create();
  running.slice(1).forEach(t => ScriptApp.deleteTrigger(t));
  console.log('Support timer ready. Active timers: ' + ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === HANDLER).length);
}

function database_(path, edits) {
  const options = {
    method: edits ? 'patch' : 'get',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true, followRedirects: false
  };
  if (edits) {
    options.contentType = 'application/json';
    options.payload = JSON.stringify(edits);
  }
  let response;
  try {
    response = UrlFetchApp.fetch(MAIL_ROOT + path, options);
  } catch (_) {
    throw new Error('Support queue connection failed');
  }
  if (response.getResponseCode() !== 200) throw new Error('Queue HTTP ' + response.getResponseCode());
  return JSON.parse(response.getContentText());
}

function pending_(bucket) {
  const data = database_('/' + bucket + '.json?orderBy=%22%24value%22&limitToFirst=40') || {};
  return Object.keys(data)
    .filter(id => /^[a-f0-9]{48}$/.test(id) && typeof data[id] === 'number')
    .sort((a, b) => data[a] - data[b])
    .map(id => ({ id, stamp: data[id] }));
}

function deliverSupportMail() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const ledger = PropertiesService.getScriptProperties();
    const owner = Session.getEffectiveUser().getEmail();
    let quota = MailApp.getRemainingDailyQuota();
    let failures = 0;
    let delivered = 0;
    const jobs = pending_('incoming');
    const replies = pending_('replies');

    // Keep a temporary deduplication marker if the database acknowledgement fails.
    function key(bucket, job) {
      const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bucket + job.id + job.stamp);
      return 'sent_' + Utilities.base64EncodeWebSafe(bytes);
    }
    function send(to, subject, body, markers) {
      if (!quota) return false;
      try {
        MailApp.sendEmail({ to, subject, body, name: 'chw3021 Support' });
      } catch (_) {
        failures++;
        return false;
      }
      quota--;
      delivered++;
      const batch = {};
      markers.forEach(k => batch[k] = String(Date.now()));
      ledger.setProperties(batch);
      return true;
    }
    function acknowledge(bucket, entries) {
      const updates = {};
      entries.forEach(job => {
        updates[bucket + '/' + job.id] = null;
        if (bucket === 'replies') updates['recipients/' + job.id] = null;
      });
      database_('.json', updates);
      entries.forEach(job => ledger.deleteProperty(key(bucket, job)));
    }

    if (jobs.length) {
      const fresh = jobs.filter(job => !ledger.getProperty(key('incoming', job)));
      if (!fresh.length || send(owner, '[chw3021] 새 비공개 문의 ' + fresh.length + '건',
          '고객지원에 새 문의가 접수됐어요.\n관리자 계정으로 로그인해 확인하세요.\n\n' + SITE + 'ko/support/admin/',
          fresh.map(job => key('incoming', job)))) {
        acknowledge('incoming', jobs);
      }
    }

    for (const job of replies) {
      const marker = key('replies', job);
      const recipient = database_('/recipients/' + job.id + '.json');
      if (recipient && !ledger.getProperty(marker)) {
        const email = recipient.email;
        if (typeof email !== 'string' || email.length > 254 || !/^[a-zA-Z0-9_+%-]+([.][a-zA-Z0-9_+%-]+)*@[a-zA-Z0-9-]+([.][a-zA-Z0-9-]+)*[.][a-zA-Z]{2,63}$/.test(email)) {
          failures++;
          continue;
        }
        if (!quota) break;
        const en = recipient.language === 'en';
        const title = en ? 'Your support request has a reply' : '비공개 문의에 답변이 등록됐어요';
        const intro = en ? 'Use the private code you saved when submitting your request to read the reply.' :
          '아래 답변 조회 화면에서 문의 등록 시 받은 비밀 코드를 입력해 주세요.';
        const info = en ? 'If you did not request this notification, please ignore this email.' :
          '직접 알림을 신청하지 않았다면 이 메일을 무시해 주세요.';
        const link = SITE + (en ? 'en' : 'ko') + '/support/#check';
        if (!send(email, '[chw3021] ' + title, intro + '\n\n' + link + '\n\n' + info, [marker])) continue;
      }
      acknowledge('replies', [job]);
    }
    const marks = ledger.getProperties();
    Object.keys(marks).filter(k => k.startsWith('sent_') && Number(marks[k]) < Date.now() - 604800000)
      .forEach(k => ledger.deleteProperty(k));
    console.log('New: ' + jobs.length + ', replies: ' + replies.length + ', emails: ' + delivered + ', failures: ' + failures);
    if (failures) throw new Error('Delivery incomplete. Pending jobs will retry.');
  } finally {
    lock.releaseLock();
  }
}
