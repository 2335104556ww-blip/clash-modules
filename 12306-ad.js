// 12306 ad blocker: answer getAdList locally with an empty ad payload
// so the splash screen never waits on ad material.
let body = '{"code":"00","message":"无广告返回"}';

try {
  const req = JSON.parse($request.body || '{}');
  if (req.placementNo === '0007') {
    body = '{"materialsList":[{"billMaterialsId":"255","filePath":"h","creativeType":1}],"advertParam":{"skipTime":1}}';
  } else if (req.placementNo === 'G0054') {
    body = '{"code":"00","materialsList":[{}]}';
  }
} catch (e) {}

$done({
  response: {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    body: body
  }
});
