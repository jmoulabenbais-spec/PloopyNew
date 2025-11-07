
const ap = Vue.createApp({
  data() {
    return {
      siteTitle: "lessons Patform",

    }
  }
});

ap.mount("#header");



const but = Vue.createApp({
  data() {
    return {
      titetud: "Enseignant",

    };
  },


  methods: {
    goBack() {
      window.location.href = 'vuehtml.html';
    }

  }
});

but.mount('#tit');

const btaj = Vue.createApp({
  data() {
    return {


    };
  },


  methods: {
    ajouter() {
      window.location.href = '';
    }

  }
});

but.mount('#btaj');


   const lesson = Vue.createApp({
      data() {
        return {
          lesson: null // json rah 5awi mn bad amrih
        };
      },
      mounted() {
        // هذا مجرد مثال بسيط لمحاكاة استلام البيانات من JSON
        // (صديقتك بعدين راح تستبدله بـ fetch('lessons.json'))
        setTimeout(() => {
          this.lesson = {
            title: "Introduction à la Programmation",
            teacher: "KAWTHER DJAMILA",
            desc: "Ce cours introduit les bases de la logique de programmation.",
            pdf: "lesson-intro.pdf"
          };
        }, 1000);
      }
    });

    lesson.mount("#lesson-list");