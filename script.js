// ========================================
// CODE LEARNING WEBSITE
// Made by TahaFarrukh-teach
// ========================================


// ========================================
// SAVE / LOAD USER PROGRESS
// ========================================

let state = JSON.parse(
  localStorage.getItem("codeLearningState") ||
  '{"xp":0,"completed":[],"started":[],"theme":"light"}'
);


function saveState() {
  localStorage.setItem(
    "codeLearningState",
    JSON.stringify(state)
  );
}


// ========================================
// CHALLENGES
// ========================================

const challenges = [

  {
    id: "py1",
    lang: "Python",
    title: "Create a Variable",
    text: "Create a variable named name and store your name in it.",
    code: 'name = "Taha"'
  },

  {
    id: "py2",
    lang: "Python",
    title: "Make a List",
    text: "Create a list called fruits containing three fruits.",
    code: 'fruits = ["apple", "mango", "orange"]'
  },

  {
    id: "py3",
    lang: "Python",
    title: "Use a Tuple",
    text: "Create a tuple called colors with three colors.",
    code: 'colors = ("red", "blue", "green")'
  },

  {
    id: "py4",
    lang: "Python",
    title: "Try a Set",
    text: "Create a set called numbers containing 1, 2 and 3.",
    code: 'numbers = {1, 2, 3}'
  },

  {
    id: "py5",
    lang: "Python",
    title: "Create a Dictionary",
    text: "Create a dictionary containing a name and age.",
    code: 'student = {"name": "Taha", "age": 13}'
  },

  {
    id: "web1",
    lang: "HTML",
    title: "Make a Heading",
    text: "Write an HTML heading that says Hello World.",
    code: "<h1>Hello World</h1>"
  },

  {
    id: "web2",
    lang: "HTML",
    title: "Create a Paragraph",
    text: "Create an HTML paragraph.",
    code: "<p>This is my website.</p>"
  },

  {
    id: "css1",
    lang: "CSS",
    title: "Change Text Color",
    text: "Set paragraph text color to blue.",
    code: "p { color: blue; }"
  },

  {
    id: "css2",
    lang: "CSS",
    title: "Change Background",
    text: "Give the webpage a light background.",
    code: "body { background: lightblue; }"
  },

  {
    id: "js1",
    lang: "JavaScript",
    title: "Say Hello",
    text: "Create JavaScript code that prints Hello World.",
    code: 'console.log("Hello World");'
  },

  {
    id: "js2",
    lang: "JavaScript",
    title: "Make a Variable",
    text: "Create a JavaScript variable called score with value 100.",
    code: "let score = 100;"
  }

];


// ========================================
// HELPER FUNCTION
// ========================================

function $(selector) {
  return document.querySelector(selector);
}


// ========================================
// TOAST MESSAGE
// ========================================

function showToast(message) {

  const toast = $("#toast");

  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}


// ========================================
// UPDATE WEBSITE PROGRESS
// ========================================

function updateUI() {

  // XP
  $("#xpTop").textContent = state.xp;
  $("#xpCount").textContent = state.xp;


  // Completed challenges
  $("#completedCount").textContent =
    state.completed.length;


  // Badges
  const badges =
    Math.floor(state.completed.length / 2);

  $("#badgeTop").textContent = badges;
  $("#badgeCount").textContent = badges;


  // Overall percentage
  const percentage = Math.round(
    (state.completed.length / challenges.length) * 100
  );


  $("#progressText").textContent =
    percentage + "%";


  $("#progressBar").style.width =
    percentage + "%";


  // Language progress
  updateLanguageProgress();


  // Challenges
  renderChallenges();
}


// ========================================
// LANGUAGE PROGRESS
// ========================================

function updateLanguageProgress() {

  const languages = [
    "Python",
    "HTML",
    "CSS",
    "JavaScript"
  ];


  const container =
    $("#languageProgress");


  container.innerHTML = "";


  languages.forEach(language => {

    const total =
      challenges.filter(
        challenge => challenge.lang === language
      ).length;


    const completed =
      challenges.filter(
        challenge =>
          challenge.lang === language &&
          state.completed.includes(challenge.id)
      ).length;


    const percentage = total === 0
      ? 0
      : Math.round((completed / total) * 100);


    container.innerHTML += `

      <div class="lp">

        <b>${language}</b>

        <span style="float:right">
          ${percentage}%
        </span>

        <div class="lp-track">

          <div
            style="width:${percentage}%">
          </div>

        </div>

      </div>

    `;

  });

}


// ========================================
// ESCAPE HTML
// ========================================

function escapeHTML(text) {

  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

}


// ========================================
// DISPLAY CHALLENGES
// ========================================

function renderChallenges() {

  const container =
    $("#challengeList");


  container.innerHTML = "";


  challenges.forEach(challenge => {

    const completed =
      state.completed.includes(
        challenge.id
      );


    const article =
      document.createElement("article");


    article.className =
      "challenge " +
      (completed ? "done" : "");


    article.innerHTML = `

      <small>
        ${challenge.lang}
      </small>

      <h3>
        ${challenge.title}

        ${completed ? " ✅" : ""}
      </h3>

      <p>
        ${challenge.text}
      </p>

      <code>
        ${escapeHTML(challenge.code)}
      </code>

      <button
        class="learn-btn challenge-btn"
        data-id="${challenge.id}"
        ${completed ? "disabled" : ""}>

        ${
          completed
          ? "Completed ✓"
          : "Complete +25 XP"
        }

      </button>

    `;


    container.appendChild(article);

  });


  // Challenge buttons
  document
    .querySelectorAll(".challenge-btn")
    .forEach(button => {

      button.addEventListener(
        "click",
        completeChallenge
      );

    });

}


// ========================================
// COMPLETE CHALLENGE
// ========================================

function completeChallenge(event) {

  const id =
    event.target.dataset.id;


  if (
    state.completed.includes(id)
  ) {
    return;
  }


  state.completed.push(id);


  // Give XP
  state.xp += 25;


  // Save progress
  saveState();


  // Update page
  updateUI();


  showToast(
    "Challenge completed! +25 XP 🎉"
  );

}


// ========================================
// LANGUAGE MODALS
// ========================================

const languageExamples = {

  Python: `
print("Hello, coder!")

name = "Taha"

print(name)
`,

  HTML: `
<!DOCTYPE html>

<h1>Hello World</h1>
<p>Welcome to my website.</p>
`,

  CSS: `
body {
  background: lightblue;
}

h1 {
  color: blue;
}
`,

  JavaScript: `
let name = "Taha";

console.log(
  "Hello " + name
);
`

};


// ========================================
// OPEN MODAL
// ========================================

function openModal(
  title,
  text,
  code,
  buttonText = "Mark as Started +10 XP"
) {

  $("#modalTitle").textContent =
    title;


  $("#modalText").textContent =
    text;


  $("#modalCode").textContent =
    code;


  $("#modalAction").textContent =
    buttonText;


  $("#modalAction").onclick =
    function () {

      state.xp += 10;

      state.started.push(title);

      saveState();

      updateUI();

      $("#modal").classList.add(
        "hidden"
      );

      showToast(
        "Great start! +10 XP 🚀"
      );

    };


  $("#modal").classList.remove(
    "hidden"
  );

}


// ========================================
// LANGUAGE BUTTONS
// ========================================

document
  .querySelectorAll(
    ".learn-btn[data-lang]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const language =
          button.dataset.lang;


        openModal(

          language + " Learning",

          "You selected " +
          language +
          ". Start with this simple example, then try a challenge.",

          languageExamples[language]

        );

      }
    );

  });


// ========================================
// LEVEL BUTTONS
// ========================================

document
  .querySelectorAll(".level-btn")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const level =
          button.dataset.level;


        let description = "";


        if (level === "Basic") {

          description =
            "Learn the foundations of programming, including variables, data types, lists, tuples, sets, dictionaries, conditions and loops.";

        }


        if (level === "Intermediate") {

          description =
            "Improve your skills with functions, modules, nested loops, error handling and mini projects.";

        }


        if (level === "Advanced") {

          description =
            "Work on bigger projects using object-oriented programming, APIs, web apps and advanced JavaScript.";

        }


        openModal(

          level + " Level",

          description,

          "Choose a lesson →\nPractice →\nComplete a challenge →\nEarn XP!",

          "Start " + level + " +10 XP"

        );

      }
    );

  });


// ========================================
// CLOSE MODAL
// ========================================

$("#closeModal").addEventListener(
  "click",
  () => {

    $("#modal").classList.add(
      "hidden"
    );

  }
);


// Close when clicking outside modal
$("#modal").addEventListener(
  "click",
  event => {

    if (
      event.target.id === "modal"
    ) {

      $("#modal").classList.add(
        "hidden"
      );

    }

  }
);


// ========================================
// MENU BUTTON
// ========================================

$("#menuBtn").addEventListener(
  "click",
  () => {

    const sidebar =
      $("#sidebar");


    sidebar.classList.toggle(
      "open"
    );

    sidebar.classList.toggle(
      "closed"
    );

  }
);


// ========================================
// SIDEBAR LINKS
// ========================================

document
  .querySelectorAll(".sidebar a")
  .forEach(link => {

    link.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(
            ".sidebar a"
          )
          .forEach(item =>
            item.classList.remove(
              "active"
            )
          );


        link.classList.add(
          "active"
        );

      }
    );

  });


// ========================================
// DARK MODE
// ========================================

$("#themeBtn").addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "dark"
    );


    if (
      document.body.classList.contains(
        "dark"
      )
    ) {

      state.theme = "dark";

      $("#themeBtn").textContent =
        "☀";

    } else {

      state.theme = "light";

      $("#themeBtn").textContent =
        "☾";

    }


    saveState();

  }
);


// ========================================
// BACK TO TOP
// ========================================

$("#backTop").addEventListener(
  "click",
  () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }
);


// ========================================
// SEARCH
// ========================================

function searchWebsite() {

  const query =
    $("#searchInput")
      .value
      .trim()
      .toLowerCase();


  if (!query) {

    showToast(
      "Type something to search 🔍"
    );

    return;

  }


  const result =
    challenges.find(challenge => {

      const text =
        (
          challenge.title +
          " " +
          challenge.text +
          " " +
          challenge.lang
        ).toLowerCase();


      return text.includes(query);

    });


  if (result) {

    location.hash =
      "challenges";


    showToast(
      "Found: " + result.title
    );

  } else {

    showToast(
      "No matching lesson found yet."
    );

  }

}


// Search button
$("#searchBtn").addEventListener(
  "click",
  searchWebsite
);


// Press Enter to search
$("#searchInput").addEventListener(
  "keydown",
  event => {

    if (event.key === "Enter") {

      searchWebsite();

    }

  }
);


// ========================================
// LOADING SCREEN
// ========================================

window.addEventListener(
  "load",
  () => {

    setTimeout(
      () => {

        $("#loader").style.display =
          "none";

      },
      1700
    );


    // Restore dark mode
    if (state.theme === "dark") {

      document.body.classList.add(
        "dark"
      );

      $("#themeBtn").textContent =
        "☀";

    }


    // Load progress
    updateUI();

  }
);


// ========================================
// WELCOME MESSAGE
// ========================================

setTimeout(() => {

  if (state.xp === 0) {

    showToast(
      "Welcome to Code Learning! 🚀"
    );

  }

}, 2000);