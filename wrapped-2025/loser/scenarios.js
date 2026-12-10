// Kịch bản "Loser Wrapped 2026" – theme troll: đầu tư thua lỗ, thị trường bết bát, còn cái nịt.
// Ánh xạ: bài hát -> mã "ôm" nhiều nhất, album -> lệnh lỗ nặng nhất,
// nghệ sĩ -> mã làm bạn đau lòng nhất, thể loại -> ngành làm bạn cháy túi, club -> hội nhà đầu tư thua lỗ.
// Mã cổ phiếu là MÃ MEME HƯ CẤU (BAG, REKT, FOMO…), không phải công ty thật. Mọi số liệu đều là minh hoạ.
// Ảnh: covers/<MÃ>.png – ảnh tự vẽ (mã, % giảm, đường giá cắm đầu).

const TK = code => "covers/" + code + ".png";

window.WRAPPED_SCENARIOS = [
  {
    id: "nothing-left",
    name: "💸 Down to the belt",
    desc: "All-in, margin, holding bags: by year end, only the belt is left.",
    data: {
      userName: "Tuan All-in",
      minutes: 131400,
      genreCount: 7,
      genre1: "Real Estate", genre2: "Steel", genre3: "Penny Stocks", genre4: "Margin", genre5: "Group Chat Tips",
      genreBar1: 100, genreBar2: 70, genreBar3: 100, genreBar4: 90, genreBar5: 100,
      listeningAge: 8, ageEra: "2018 peak",
      highlightColor: "#FF3B47", accentColor: "#1EC8FF",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.6,
      songCount: 2316,
      topSong1: "BAG", topSong2: "REKT", topSong3: "FOMO", topSong4: "HODL", topSong5: "DUMP",
      topSongArtist1: "Bag Holdings JSC", topSongArtist2: "Rekt Securities", topSongArtist3: "Fomo Land Group", topSongArtist4: "Hodl Steel Corp", topSongArtist5: "Dump & Sons",
      topSongCover1: TK("BAG"), topSongCover2: TK("REKT"), topSongCover3: TK("FOMO"), topSongCover4: TK("HODL"), topSongCover5: TK("DUMP"),
      topSongPlays: 37,
      albumCount: 42,
      topAlbum: "PUMP", topAlbumArtist: "-74% return", topAlbumMinutes: 213,
      topAlbum2: "RIP", topAlbum3: "YOLO", topAlbum4: "MOON", topAlbum5: "OOPS",
      topAlbumArtist2: "-68% return", topAlbumArtist3: "-61% return", topAlbumArtist4: "-55% return", topAlbumArtist5: "-48% return",
      topAlbumCover1: TK("PUMP"), topAlbumCover2: TK("RIP"), topAlbumCover3: TK("YOLO"), topAlbumCover4: TK("MOON"), topAlbumCover5: TK("OOPS"),
      artistCount: 64,
      topArtist1: "HOPE", topArtist2: "COPE", topArtist3: "CRY", topArtist4: "SOS", topArtist5: "GG",
      topArtistPhoto1: TK("HOPE"), topArtistPhoto2: TK("COPE"), topArtistPhoto3: TK("CRY"), topArtistPhoto4: TK("SOS"), topArtistPhoto5: TK("GG"),
      topArtistMinutes: 20160, topArtistPercentLabel: "0.01%",
      clubName: "Club Nothing Left", clubDesc: "Your club went all in. Members now own a belt and a lot of hope.",
      clubRole: "Professional Bag Holder", clubRoleDesc: "You never sell at a loss. You just average down. And wait.",
      clubPercentLabel: "62%",
      clubFav1: "SAD", clubFav2: "MEH", clubFav3: "ZZZ", clubFav4: "NOPE", clubFav5: "BRB", clubFav6: "LOL",
      clubFavPhoto1: TK("SAD"), clubFavPhoto2: TK("MEH"), clubFavPhoto3: TK("ZZZ"), clubFavPhoto4: TK("NOPE"), clubFavPhoto5: TK("BRB"), clubFavPhoto6: TK("LOL"),
      highlightTitle1: "Margin Call at 2 AM", highlightTitle2: "Bought the Exact Top", highlightTitle3: "Portfolio Hit Zero",
      highlightDate1: "MAR 13", highlightDate2: "JUL 04", highlightDate3: "OCT 31"
    }
  },

  {
    id: "blown-account",
    name: "🔥 Rookie wiped out",
    desc: "Entered right at the top, maxed out margin, got force-sold.",
    data: {
      userName: "Lan YOLO",
      minutes: 21600,
      genreCount: 4,
      genre1: "Securities", genre2: "Hype", genre3: "Real Estate", genre4: "Margin", genre5: "TikTok Tips",
      genreBar1: 100, genreBar2: 65, genreBar3: 100, genreBar4: 90, genreBar5: 100,
      listeningAge: 1, ageEra: "2025 FOMO wave",
      highlightColor: "#FF3B47", accentColor: "#F5C518",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.9,
      songCount: 188,
      topSong1: "YOLO", topSong2: "FOMO", topSong3: "PUMP", topSong4: "MOON", topSong5: "LOL",
      topSongArtist1: "Yolo Capital", topSongArtist2: "Fomo Land Group", topSongArtist3: "Pump Energy", topSongArtist4: "Moon Tech", topSongArtist5: "Lol Media",
      topSongCover1: TK("YOLO"), topSongCover2: TK("FOMO"), topSongCover3: TK("PUMP"), topSongCover4: TK("MOON"), topSongCover5: TK("LOL"),
      topSongPlays: 21,
      albumCount: 9,
      topAlbum: "MOON", topAlbumArtist: "-66% return", topAlbumMinutes: 9,
      topAlbum2: "YOLO", topAlbum3: "PUMP", topAlbum4: "FOMO", topAlbum5: "OOPS",
      topAlbumArtist2: "-52% return", topAlbumArtist3: "-47% return", topAlbumArtist4: "-39% return", topAlbumArtist5: "-30% return",
      topAlbumCover1: TK("MOON"), topAlbumCover2: TK("YOLO"), topAlbumCover3: TK("PUMP"), topAlbumCover4: TK("FOMO"), topAlbumCover5: TK("OOPS"),
      artistCount: 13,
      topArtist1: "FOMO", topArtist2: "PUMP", topArtist3: "YOLO", topArtist4: "RIP", topArtist5: "OOPS",
      topArtistPhoto1: TK("FOMO"), topArtistPhoto2: TK("PUMP"), topArtistPhoto3: TK("YOLO"), topArtistPhoto4: TK("RIP"), topArtistPhoto5: TK("OOPS"),
      topArtistMinutes: 4380, topArtistPercentLabel: "2%",
      clubName: "Club Margin Call", clubDesc: "Your club borrowed to the max. Members learned what force sell means the hard way.",
      clubRole: "Top Buyer", clubRoleDesc: "You always buy the exact peak. Truly a gift.",
      clubPercentLabel: "41%",
      clubFav1: "YOLO", clubFav2: "PUMP", clubFav3: "MOON", clubFav4: "FOMO", clubFav5: "DUMP", clubFav6: "RIP",
      clubFavPhoto1: TK("YOLO"), clubFavPhoto2: TK("PUMP"), clubFavPhoto3: TK("MOON"), clubFavPhoto4: TK("FOMO"), clubFavPhoto5: TK("DUMP"), clubFavPhoto6: TK("RIP"),
      highlightTitle1: "First Day, First Loss", highlightTitle2: "Force Sold at the Bottom", highlightTitle3: "Deleted the App",
      highlightDate1: "JAN 02", highlightDate2: "APR 08", highlightDate3: "APR 09"
    }
  },

  {
    id: "five-years",
    name: "🫠 Five years of holding losses",
    desc: "Bought the 2021 top, still holding, still believes it will break even one day.",
    data: {
      userName: "Hung Forever",
      minutes: 64800,
      genreCount: 5,
      genre1: "Real Estate", genre2: "Steel", genre3: "Securities", genre4: "Seafood", genre5: "Banking",
      genreBar1: 100, genreBar2: 70, genreBar3: 100, genreBar4: 95, genreBar5: 100,
      listeningAge: 5, ageEra: "2021 peak",
      highlightColor: "#1EC8FF", accentColor: "#FF3B47",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.6,
      songCount: 74,
      topSong1: "HODL", topSong2: "HOPE", topSong3: "BAG", topSong4: "ZZZ", topSong5: "COPE",
      topSongArtist1: "Hodl Steel Corp", topSongArtist2: "Hope Real Estate", topSongArtist3: "Bag Holdings JSC", topSongArtist4: "Zzz Seafood", topSongArtist5: "Cope Banking",
      topSongCover1: TK("HODL"), topSongCover2: TK("HOPE"), topSongCover3: TK("BAG"), topSongCover4: TK("ZZZ"), topSongCover5: TK("COPE"),
      topSongPlays: 12,
      albumCount: 6,
      topAlbum: "HODL", topAlbumArtist: "-81% return", topAlbumMinutes: 1826,
      topAlbum2: "BAG", topAlbum3: "HOPE", topAlbum4: "ZZZ", topAlbum5: "SAD",
      topAlbumArtist2: "-77% return", topAlbumArtist3: "-70% return", topAlbumArtist4: "-58% return", topAlbumArtist5: "-44% return",
      topAlbumCover1: TK("HODL"), topAlbumCover2: TK("BAG"), topAlbumCover3: TK("HOPE"), topAlbumCover4: TK("ZZZ"), topAlbumCover5: TK("SAD"),
      artistCount: 6,
      topArtist1: "HOPE", topArtist2: "HODL", topArtist3: "SAD", topArtist4: "MEH", topArtist5: "BRB",
      topArtistPhoto1: TK("HOPE"), topArtistPhoto2: TK("HODL"), topArtistPhoto3: TK("SAD"), topArtistPhoto4: TK("MEH"), topArtistPhoto5: TK("BRB"),
      topArtistMinutes: 52560, topArtistPercentLabel: "0.001%",
      clubName: "Club Hope Forever", clubDesc: "Your club believes every red candle is temporary. It has been five years.",
      clubRole: "Lifetime Holder", clubRoleDesc: "You bought the 2021 top and you are not leaving without your money back.",
      clubPercentLabel: "27%",
      clubFav1: "HOPE", clubFav2: "BAG", clubFav3: "HODL", clubFav4: "SAD", clubFav5: "ZZZ", clubFav6: "COPE",
      clubFavPhoto1: TK("HOPE"), clubFavPhoto2: TK("BAG"), clubFavPhoto3: TK("HODL"), clubFavPhoto4: TK("SAD"), clubFavPhoto5: TK("ZZZ"), clubFavPhoto6: TK("COPE"),
      highlightTitle1: "Almost Back to Even", highlightTitle2: "Down Another 20%", highlightTitle3: "Still Holding",
      highlightDate1: "FEB 18", highlightDate2: "FEB 19", highlightDate3: "DEC 31"
    }
  }
];
