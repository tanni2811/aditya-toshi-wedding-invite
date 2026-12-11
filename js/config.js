/* =========================================================================
   WEDDING INVITATION - CONTENT CONFIG
   -------------------------------------------------------------------------
   Edit everything in this ONE file to change what the site shows.
   No HTML/CSS knowledge needed for basic edits - just replace the text
   between the quotes. Save the file and refresh the browser to see changes.

   NOTES:
   - This is placeholder/sample content (same style as the reference video)
     so you can see the whole site working first.
   - Dates use the format "YYYY-MM-DDTHH:MM:SS" (24-hour clock) for
     `weddingDate` because the countdown timer needs to parse it. Everything
     else is just plain display text and can be written however you like.
   - Set an image path (e.g. "assets/images/venue.jpg") on any `img` field
     once you have a real photo. Leave it as null to keep the elegant
     decorative placeholder.
   ========================================================================= */

window.WEDDING_CONFIG = {

  // ---- Couple -------------------------------------------------------
  couple: {
    groom: "Aditya",
    bride: "Toshi",
    groomFull: "Mr. Aditya",
    brideFull: "Ms. Toshi",
    monogram: "A & T"
  },

  // ---- Families -------------------------------------------------------
  families: {
    groomFamilyName: "Chourasiya",
    brideFamilyName: "Chourasiya",
    groomParents: "Mrs. Seema & Mr. Kamal Kishore Chourasiya",
    groomGrandparents: "Late Smt. Durga Devi & Late Shri Babulal Ji Chourasiya",
    brideParents: "Mrs. Leela Chourasiya & Mr. Mahendra Chourasiya",
    brideGrandparents: "Late Smt. Ramkanya Chourasiya & Shri RamPrasad Ji Chourasiya"
  },

  // ---- Cover / intro text --------------------------------------------
  coverHashtag: "#AdiShiKiShaadi",
  coverInviteLine: "The Chourasiya family invite you and your family to celebrate the auspicious wedding of Aditya and Toshi.",

  // ---- Logo used on the cover seal (transparent PNG) --------------------
  logo: {
    src: "assets/images/logo.png"
  },

  // ---- Dates ------------------------------------------------------------
  // weddingDate MUST stay in this exact format - it drives the countdown.
  weddingDate: "2027-01-31T19:00:00",
  weddingDateDisplay: "Sunday · 31st January 2027",
  weddingDateShort: "31st January, 2027",
  tagline: "The start of a beautiful journey, shared with the ones we love most.",

  // ---- Couple photo ------------------------------------------------------
  // Shown on its own as a pinned photo print, in its own section after the
  // ceremonies and just before the footer. Set to "" to hide it.
  couplePhoto: "assets/images/gallery/proposal.jpg",

  // ---- Film reel ("Our Beautiful Moments") --------------------------------
  // The photos scroll past on a film strip, in this order. galleryCaption is
  // the one line shown under the strip. portrait:true shows the whole upright
  // photo (face and body) instead of cropping it into the landscape frame.
  galleryCaption: "Forever Begins Here",
  gallery: [
    { img: "assets/images/reel/reel-1.jpg" },
    { img: "assets/images/reel/reel-2.jpg" },
    { img: "assets/images/reel/reel-4.jpg" },
    { img: "assets/images/reel/reel-5.jpg" },
    { img: "assets/images/reel/reel-6.jpg" },
    { img: "assets/images/reel/reel-7.jpg" },
    { img: "assets/images/reel/reel-8.jpg", portrait: true }
  ],

  // ---- Venue -------------------------------------------------------------
  // mapQuery: precise "lat,lng" used to pin the embedded map (falls back to
  // `address` if left empty). directionsUrl: the exact Google Maps place
  // link, used by "Get Directions" (falls back to a search on `address`).
  venue: {
  name: "Parasmani, Neemuch",
  address: "Parasmani, Neemuch, Madhya Pradesh, India",
  mobile: "Mob : 7898312230",
  mapQuery: "Parasmani, Neemuch",
  directionsUrl: "https://maps.app.goo.gl/qAi74KDuyFaYFf5i8",
  img: null
},

  // ---- Ceremonies ("Sacred Ceremonies") ---------------------------------
  // icon must be one of: haldiCarnival, sangeetDark, pheras, baratReception
  // theme must be one of: lavender, dark, fire, royal, blush (only affects
  // the theme badge's color if you add a themeLabel; the photo IS the card)
  //
  // bgImage: the real photo used as this card's full background.
  // darkText: set true when the photo's open space is LIGHT (so the text
  //   needs dark ink) - leave it off for a dark/night photo like Sangeet's,
  //   which shows white text instead.
  // boldText: extra-bold schedule text (used for Musical Pheras & Barat on
  //   Wheels/Reception, whose photos need stronger contrast).
  // textTop: where the text block starts, as a % down the card - tune this
  //   per photo so the text lands in its open/empty space.
  // venue: a short venue label shown on the card (plain text, no map).
  // venueMap: instead of a plain venue label, show the venue name PLUS an
  //   embedded map + "Get Directions" button (like the main venue section)
  //   in a panel below the photo. { mapQuery: "lat,lng", directionsUrl }
  // schedule: optional list of {label, time} sub-events under a single
  //   date, shown instead of one time line (Musical Pheras, Barat/Reception).
  // scheduleGroups: optional list of {date, items: [{label,time}]} for a
  //   ceremony that spans several dates (Manglik Programme) - rendered in
  //   a panel below the photo, alongside the venue/map.
  ceremonies: [
    {
      icon: "manglik",
      theme: "blush",
      name: "Shagun Ke pal",
      bgImage: "assets/images/ceremonies/manglik-bg.jpg",
      darkText: true,
      denseText: true,
      textTop: "18%",
      venue: "Parasmani Garden",
      venueMap: {
        mapQuery: "Parasmani, Neemuch",
        directionsUrl: "https://maps.app.goo.gl/qAi74KDuyFaYFf5i8"
      },
      scheduleGroups: [
        {
          date: "30 January 2027",
          items: [
            { label: "Shri Ganesh Sthapna", time: "08:00 AM" },
            { label: "Mandap", time: "9:30 AM" },
            { label: "Mata Ji Poojan", time: "10:30 AM" }
          ]
        },
        {
          date: "30 January 2027",
          items: [
            { label: "Khal Mitti", time: "02:00 PM" },
            { label: "DJ Night", time: "8:00 PM" }
          ]
        },
        {
          date: "31 January 2027",
          items: [
            { label: "Tilak Oodhni", time: "10:00 AM" },
            { label: "Bhaat (Groom)", time: "1:00 PM" },
            { label: "Var Nikasi", time: "5:00 PM" }
          ]
        },
        {
          date: "31 January 2027",
          items: [
            { label: "Subh Lagna", time: "Midnight" }
          ]
        }
      ]
    },
    {
      icon: "haldiCarnival",
      theme: "lavender",
      name: "Haldi Carnival",
      subtitle: "Colorful Fiesta",
      date: "30th January 2027",
      time: "3:30 PM onwards",
      themeLabelHeading: "Dress Code",
      themeLabel: "Shades Of Lavender",
      venue: "Parasmani",
      bgImage: "assets/images/ceremonies/haldi-carnival-bg.jpg",
      darkText: true,
      textTop: "8%"
    },
    {
      icon: "sangeetDark",
      theme: "dark",
      name: "Engagement & Sangeet with Celebration & Dinner",
      subtitle: "Sip, Sparkle & Say ‘Yes’",
      date: "30th January 2027",
      time: "8:00 PM onwards",
      themeLabelHeading: "Dress Code",
      themeLabel: "Glam and Glitter",
      venue: "Parasmani",
      bgImage: "assets/images/ceremonies/sangeet-bg.jpg",
      textTop: "23%"
    },
    {
      icon: "pheras",
      theme: "fire",
      name: "Musical Pheras",
      subtitle: "Sacred Vows Of Forever",
      date: "31st January 2027",
      themeLabel: "",
      venue: "Parasmani",
      bgImage: "assets/images/ceremonies/pheras-bg.jpg",
      darkText: true,
      boldText: true,
      textTop: "7%",
      schedule: [
        { label: "Tilak Oodhni", time: "10:00 AM" },
        { label: "Musical Pheras", time: "Midnight" }
      ]
    },
    {
      icon: "baratReception",
      theme: "royal",
      name: "Barat On Wheels<br>&<br>Reception",
      subtitle: "Happily Ever After Party",
      date: "31st January 2027",
      themeLabel: "",
      venue: "Parasmani",
      bgImage: "assets/images/ceremonies/barat-reception-bg.jpg",
      darkText: true,
      boldText: true,
      textTop: "24%",
      schedule: [
        { label: "Barat", time: "7:30 PM" },
        { label: "Dinner", time: "8:00 PM onwards" },
        { label: "Varmala", time: "9:30 PM" }
      ]
    },
    {
      icon: "baratReception",
      theme: "blush",
      name: "Vidai",
      subtitle: "From celebration to farewell, wrapped in love and tears",
      subtitleMaxWidth: "72%",
      date: "01st February 2027",
      time: "Early Morning",
      venue: "Parasmani",
      bgImage: "assets/images/ceremonies/bheegi-palkein-bg.jpg",
      darkText: true,
      venueGap: "0px",
      textTop: "26%"
    }
  ],

  // ---- Background music -----------------------------------------------
  // Drop a royalty-free mp3 at assets/audio/music.mp3 (see the README in
  // that folder for free/legal sources). The toggle button works fine even
  // before the file exists - it just won't produce sound yet.
  audio: {
    src: "assets/audio/music.mp3"
  },

  // ---- Footer ---------------------------------------------------------
  footer: {
    // shown as its own block at the very start of the footer, above R.S.V.P.
    childRequest: {
      title: "Child Request",
      message: "Haldi Hai Chandan Hai, Rishto Ka Bandhan Hai, Mere Mama/Chacha Ki Shadi Mein Aap Sab Ka Abhinandan Hai...",
      names: "Twinkle, Pihu, Bhavya, Jojo, Jenisha, Nivi, Trisha, Anant, Shivansh"
    },
    rsvp: {
      title: "Special Invitation",
      names: [
        "Smt. Asha Chourasiya & Sharad Ji Chourasiya (Ahmedabad)",
        "Smt. Manju Chourasiya & Murli Manohar Ji Chourasiya (Indore)",
        "Smt. Sunita Chourasiya & Vinod Ji Chourasiya (Neemuch)"
      ]
    },
    awaitingEyes: {
      title: "Awaiting Your Presence",
      names: [
        "Mrs. Neelu Chourasiya & Mr. Ajay Kumar Chourasiya",
        "Ms. Anushka Chourasiya",
        "Er. Tanishq Chourasiya", 
        "Ms. Sonam Chourasiya", 
        "Ms. Kanak Chourasiya"
      ]
    },
    compliments: {
      title: "With Best Compliments From",
      lines: [
        "Late Indradevi & Jeevan Prakash Ji Chourasiya,",
        "Mrs. Pratibha & Mr. Deepak,",
        "Mrs. Ritu & Mr. Sandeep"
      ]
    },
    invitation: {
      title: "A Cordial Invitation From",
      name: "Mrs. Seema Chourasiya & Mr. Kamal Kishore Chourasiya (N.Pa.)",
      address: [
        "Neemuch City, Madhya Pradesh"
      ],
      mobiles: ["9617891405", "7898312230", "8085203018"]
    },
    establishments: {
      title: "Our Establishments",
      names: [
        "Chourasiya Pan Centre (Neemuch City)",
        "Classic Pan Palace (CRPF Road)",
        "Kamal Kishore, Nagar Palika (Neemuch)"
      ]
    },
  }
};
