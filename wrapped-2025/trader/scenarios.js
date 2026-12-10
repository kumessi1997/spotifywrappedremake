// Kịch bản "Trader Wrapped" – nhà đầu tư chứng khoán Việt Nam.
// Ánh xạ: bài hát -> mã giao dịch nhiều nhất, album -> lệnh lãi nhất,
// nghệ sĩ -> mã trong watchlist, thể loại -> ngành, club -> kiểu nhà đầu tư.
// Chữ trong animation bằng tiếng Anh. Font Be Vietnam Pro vẫn hiển thị đúng nếu có tên riêng tiếng Việt.
// Số liệu (lợi nhuận, % thay đổi…) là minh hoạ cho demo, không phải dữ liệu thị trường thật.
// Ảnh: covers/<MÃ>.png – ảnh tự vẽ (mã + % + đường giá), không dùng logo công ty.

const TK = code => "covers/" + code + ".png";

window.WRAPPED_SCENARIOS = [
  {
    id: "veteran",
    name: "📈 Seasoned investor",
    desc: "A trader with years of experience: trades steadily and lets winners run.",
    data: {
      userName: "Minh Trader",
      minutes: 86400,
      genreCount: 9,
      genre1: "Banking", genre2: "Steel", genre3: "Securities", genre4: "Technology", genre5: "Real Estate",
      genreBar1: 100, genreBar2: 70, genreBar3: 100, genreBar4: 100, genreBar5: 100,
      listeningAge: 19, ageEra: "2007 bull run",
      highlightColor: "#00C46A", accentColor: "#B14BFF",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.6,
      songCount: 1284,
      topSong1: "FPT", topSong2: "HPG", topSong3: "VCB", topSong4: "SSI", topSong5: "MWG",
      topSongArtist1: "FPT Corporation", topSongArtist2: "Hoa Phat Group", topSongArtist3: "Vietcombank", topSongArtist4: "SSI Securities", topSongArtist5: "Mobile World",
      topSongCover1: TK("FPT"), topSongCover2: TK("HPG"), topSongCover3: TK("VCB"), topSongCover4: TK("SSI"), topSongCover5: TK("MWG"),
      topSongPlays: 96,
      albumCount: 37,
      topAlbum: "VIX", topAlbumArtist: "+128% return", topAlbumMinutes: 46,
      topAlbum2: "DGC", topAlbum3: "MBB", topAlbum4: "PNJ", topAlbum5: "GMD",
      topAlbumArtist2: "+64% return", topAlbumArtist3: "+38% return", topAlbumArtist4: "+27% return", topAlbumArtist5: "+21% return",
      topAlbumCover1: TK("VIX"), topAlbumCover2: TK("DGC"), topAlbumCover3: TK("MBB"), topAlbumCover4: TK("PNJ"), topAlbumCover5: TK("GMD"),
      artistCount: 52,
      topArtist1: "VNM", topArtist2: "VIC", topArtist3: "TCB", topArtist4: "ACB", topArtist5: "MSN",
      topArtistPhoto1: TK("VNM"), topArtistPhoto2: TK("VIC"), topArtistPhoto3: TK("TCB"), topArtistPhoto4: TK("ACB"), topArtistPhoto5: TK("MSN"),
      topArtistMinutes: 12840, topArtistPercentLabel: "0.3%",
      clubName: "Club Diamond Hands", clubDesc: "Your club never panic sells. Members hold through every red session.",
      clubRole: "Bottom Fisher", clubRoleDesc: "You buy the dip while everyone else is still panicking.",
      clubPercentLabel: "17%",
      clubFav1: "VHM", clubFav2: "STB", clubFav3: "REE", clubFav4: "VND", clubFav5: "HDB", clubFav6: "KDH",
      clubFavPhoto1: TK("VHM"), clubFavPhoto2: TK("STB"), clubFavPhoto3: TK("REE"), clubFavPhoto4: TK("VND"), clubFavPhoto5: TK("HDB"), clubFavPhoto6: TK("KDH"),
      highlightTitle1: "Hit the Ceiling Day", highlightTitle2: "Survived a Margin Call", highlightTitle3: "Biggest Green Session",
      highlightDate1: "MAR 05", highlightDate2: "APR 09", highlightDate3: "AUG 12"
    }
  },

  {
    id: "f0",
    name: "🐣 Rookie investor",
    desc: "New investor: small orders, chases hot tips.",
    data: {
      userName: "Lan F0",
      minutes: 9600,
      genreCount: 3,
      genre1: "Securities", genre2: "Retail", genre3: "Real Estate", genre4: "Oil & Gas", genre5: "Banking",
      genreBar1: 100, genreBar2: 80, genreBar3: 100, genreBar4: 80, genreBar5: 100,
      listeningAge: 1, ageEra: "2025 rally",
      highlightColor: "#00C46A", accentColor: "#F5C518",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.9,
      songCount: 58,
      topSong1: "SSI", topSong2: "VND", topSong3: "VIX", topSong4: "HPG", topSong5: "VIC",
      topSongArtist1: "SSI Securities", topSongArtist2: "VNDirect", topSongArtist3: "VIX Securities", topSongArtist4: "Hoa Phat Group", topSongArtist5: "Vingroup",
      topSongCover1: TK("SSI"), topSongCover2: TK("VND"), topSongCover3: TK("VIX"), topSongCover4: TK("HPG"), topSongCover5: TK("VIC"),
      topSongPlays: 14,
      albumCount: 6,
      topAlbum: "VND", topAlbumArtist: "+12% return", topAlbumMinutes: 3,
      topAlbum2: "SSI", topAlbum3: "HPG", topAlbum4: "VIX", topAlbum5: "VIC",
      topAlbumArtist2: "+6% return", topAlbumArtist3: "+2% return", topAlbumArtist4: "-4% return", topAlbumArtist5: "-9% return",
      topAlbumCover1: TK("VND"), topAlbumCover2: TK("SSI"), topAlbumCover3: TK("HPG"), topAlbumCover4: TK("VIX"), topAlbumCover5: TK("VIC"),
      artistCount: 11,
      topArtist1: "VIC", topArtist2: "VHM", topArtist3: "FPT", topArtist4: "VNM", topArtist5: "MWG",
      topArtistPhoto1: TK("VIC"), topArtistPhoto2: TK("VHM"), topArtistPhoto3: TK("FPT"), topArtistPhoto4: TK("VNM"), topArtistPhoto5: TK("MWG"),
      topArtistMinutes: 2210, topArtistPercentLabel: "5%",
      clubName: "Club FOMO", clubDesc: "Your club buys the hottest tip in the group chat. Members never sleep before ATO.",
      clubRole: "Chart Chaser", clubRoleDesc: "You jump in when the candle is already purple.",
      clubPercentLabel: "34%",
      clubFav1: "VIX", clubFav2: "VND", clubFav3: "SSI", clubFav4: "HPG", clubFav5: "STB", clubFav6: "DGC",
      clubFavPhoto1: TK("VIX"), clubFavPhoto2: TK("VND"), clubFavPhoto3: TK("SSI"), clubFavPhoto4: TK("HPG"), clubFavPhoto5: TK("STB"), clubFavPhoto6: TK("DGC"),
      highlightTitle1: "First Order Matched", highlightTitle2: "Bought the Top", highlightTitle3: "First Green Week",
      highlightDate1: "JAN 06", highlightDate2: "JUL 21", highlightDate3: "OCT 13"
    }
  },

  {
    id: "bear",
    name: "🔻 Season of holding losses",
    desc: "A year in the red: red highlight, cyan (floor price) accent.",
    data: {
      userName: "Hung Hold",
      minutes: 41200,
      genreCount: 6,
      genre1: "Real Estate", genre2: "Steel", genre3: "Securities", genre4: "Seafood", genre5: "Banking",
      genreBar1: 100, genreBar2: 70, genreBar3: 100, genreBar4: 90, genreBar5: 100,
      listeningAge: 8, ageEra: "2018 peak",
      highlightColor: "#FF3B47", accentColor: "#1EC8FF",
      imageFit: "cover", imageBg: "#0B0F14",
      motionSeconds: 0.6,
      songCount: 342,
      topSong1: "MSN", topSong2: "KDH", topSong3: "PNJ", topSong4: "VNM", topSong5: "REE",
      topSongArtist1: "Masan Group", topSongArtist2: "Khang Dien House", topSongArtist3: "Phu Nhuan Jewelry", topSongArtist4: "Vinamilk", topSongArtist5: "REE Corporation",
      topSongCover1: TK("MSN"), topSongCover2: TK("KDH"), topSongCover3: TK("PNJ"), topSongCover4: TK("VNM"), topSongCover5: TK("REE"),
      topSongPlays: 41,
      albumCount: 19,
      topAlbum: "ACB", topAlbumArtist: "+3% return", topAlbumMinutes: 210,
      topAlbum2: "VCB", topAlbum3: "MSN", topAlbum4: "KDH", topAlbum5: "PNJ",
      topAlbumArtist2: "+1% return", topAlbumArtist3: "-18% return", topAlbumArtist4: "-22% return", topAlbumArtist5: "-31% return",
      topAlbumCover1: TK("ACB"), topAlbumCover2: TK("VCB"), topAlbumCover3: TK("MSN"), topAlbumCover4: TK("KDH"), topAlbumCover5: TK("PNJ"),
      artistCount: 27,
      topArtist1: "MSN", topArtist2: "REE", topArtist3: "PNJ", topArtist4: "KDH", topArtist5: "VNM",
      topArtistPhoto1: TK("MSN"), topArtistPhoto2: TK("REE"), topArtistPhoto3: TK("PNJ"), topArtistPhoto4: TK("KDH"), topArtistPhoto5: TK("VNM"),
      topArtistMinutes: 18400, topArtistPercentLabel: "0.1%",
      clubName: "Club Hold Forever", clubDesc: "Your club believes every red candle is temporary. Members average down with pride.",
      clubRole: "Bag Holder", clubRoleDesc: "You never sell at a loss. You just wait. And wait.",
      clubPercentLabel: "29%",
      clubFav1: "MSN", clubFav2: "KDH", clubFav3: "PNJ", clubFav4: "REE", clubFav5: "VNM", clubFav6: "ACB",
      clubFavPhoto1: TK("MSN"), clubFavPhoto2: TK("KDH"), clubFavPhoto3: TK("PNJ"), clubFavPhoto4: TK("REE"), clubFavPhoto5: TK("VNM"), clubFavPhoto6: TK("ACB"),
      highlightTitle1: "Floor Price Day", highlightTitle2: "Averaged Down Again", highlightTitle3: "Finally Back to Even",
      highlightDate1: "APR 08", highlightDate2: "JUN 17", highlightDate3: "NOV 20"
    }
  }
];
