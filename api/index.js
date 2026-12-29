export default function handler(req, res) {
  const url = req.url || "";
  console.log("HIT:", req.method, url);

  res.setHeader('Content-Type', 'application/json');

  // 1. Obsługa list produktów (maski, prezenty, monety)
  if (url.includes('/product/list')) {
    return res.status(200).json({
      success: true,
      result: []
    });
  }

  // 2. Model użytkownika riko.ly dla logowania (Musical.ly 6.5.0)
  const userObj = {
    userId: 50001,
    id: 50001,
    nickName: "riko.ly",
    handle: "riko.ly",
    userName: "riko.ly",
    email: "riko@musical.ly",
    phone: "",
    countryCode: "PL",
    avatarUrl: "https://github.io",
    bio: "",
    gender: 0,
    birthday: "2000-01-01",
    isNewUser: false,
    verified: false,
    isPrivate: false,
    status: 1,
    createTime: 1516665600000,
    updateTime: 1516665600000,
    followerCount: 100,
    followingCount: 10,
    videoCount: 5,
    heartCount: 1271
  };

  // 3. Odpowiedź dla /rest/passport/v2/login
  return res.status(200).json({
    success: true,
    result: {
      token: "dummysessionkey1234567890",
      sessionId: "dummysessionkey1234567890",
      isNewUser: false,
      userId: 50001,
      user: userObj,
      passportUser: userObj,
      account: userObj
    }
  });
}
