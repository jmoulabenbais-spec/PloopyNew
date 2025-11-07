const app = Vue.createApp({
  data() {
    return {
      siteTitle: "lessons Patform",
      //   message: "Welcome ! Choose from the list to begin learning ",
    }
  }
});

app.mount("#main-header");

const ap = Vue.createApp({
  data() {
    return {

      message1: "Welcome ! Choose from the list to start learning 🎓 ",
      description: "An interactive educational platform designed to make learning simple and engaging.Users can browse through various lessons, read clear explanations, and choose what suits them best. The platform features a clean and user-friendly design that helps learners stay focused without distractions. Our goal is to make education accessible to everyone in an easy and enjoyable way ",

    }
  }
});

ap.mount("#introduction");

const but = Vue.createApp({
  data() {
    return {
      startMessage: "Click the button below to start learning!",
      message2: "Select what you want to be:",

    };
  },


  methods: {
    goToStudent() {
      window.location.href = 'étudiant.html';
    },
    goToTeacher() {
      window.location.href = 'ensegnant.html';
    }
  }
});

but.mount('#butt');






















//    const butt = Vue.createApp({
//   data() {
//     return {
//         startMessage: "Click the button below to start learning!",
//       lessons: [],
//       showLessons: false
//     };
//   },
//   methods: {
//     async goToLessons() {
//       const response = await fetch('vuejson.json');
//       const data = await response.json();
//       this.lessons = data;
//       this.showLessons = true;
//     }
//   }
// });

//     butt.mount("#butt");

