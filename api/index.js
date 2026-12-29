export default function handler(req, res) {
  const url = req.url || "";
  console.log("HIT:", req.method, url);

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('token', 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6');
  res.setHeader('Set-Cookie', 'sessionid=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6; Path=/');

  if (url.includes('/product/list')) {
    return res.status(200).json({
      success: true,
      result: []
    });
  }

  const userObj = {
    userId: 50001,
    user_id: 50001,
    uid: "50001",
    id: 50001,
    nickName: "riko.ly",
    nickname: "riko.ly",
    handle: "riko.ly",
    userName: "riko.ly",
    unique_id: "riko.ly",
    email: "riko@musical.ly",
    phone: "+48123456789",
    mobile: "+48123456789",
    countryCode: "PL",
    region: "PL",
    avatarUrl: "https://github.io",
    avatarThumb: "https://github.io",
    avatarMedium: "https://github.io",
    avatarLarge: "https://github.io",
    bio: "Musical.ly revival account",
    signature: "Musical.ly revival account",
    gender: 1,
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

  return res.status(200).json({
    success: true,
    code: 0,
    message: "success",
    token: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    result: {
      token: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      sessionId: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      session_key: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      ticket: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      isNewUser: false,
      loginType: "EMAIL",
      userId: 50001,
      user: userObj,
      userInfo: userObj,
      passportUser: userObj,
      account: userObj
    }
  });
}
