import "./style.css";
import { getElementById } from "./utils/getElementById";

const app = getElementById("app");

const formLogin = getElementById("form_login");

const store = {
  user: null,
  isLogin: false,

  login(data) {
    this.user = data;
    this.isLogin = true;
  },

  saveData(data) {
    localStorage.setItem('user', JSON.stringify(data))
  }
}
const user = localStorage.getItem('user')

const dataUser = [


  {
    id: 0,
    name: "Joel",
    role: "coder",
    email: "joel.hz@riwi.io",
    password: "coder123",
  },

  {
    id: 1,
    name: "Alejandro",
    role: "coder",
    email: "alejandro.villanueva@riwi.io",
    password: "coder123",
  },
  {
    id: 2,
    name: "Abrahan",
    role: "team leader",
    email: "abrahan.villa@riwi.io",
    password: "teamleader123",
  },
  {
    id: 3,
    name: "Camila",
    role: "designer",
    email: "camila.rojas@riwi.io",
    password: "designer123",
  },
  {
    id: 4,
    name: "Sebastian",
    role: "backend developer",
    email: "sebastian.mora@riwi.io",
    password: "backend123",
  },
  {
    id: 5,
    name: "Valentina",
    role: "frontend developer",
    email: "valentina.gomez@riwi.io",
    password: "frontend123",
  },
  {
    id: 6,
    name: "Juan",
    role: "qa tester",
    email: "juan.perez@riwi.io",
    password: "qatester123",
  },
  {
    id: 7,
    name: "Laura",
    role: "project manager",
    email: "laura.castillo@riwi.io",
    password: "manager123",
  },
  {
    id: 8,
    name: "Daniel",
    role: "devops",
    email: "daniel.ramirez@riwi.io",
    password: "devops123",
  },
  {
    id: 9,
    name: "Sofia",
    role: "ux/ui designer",
    email: "sofia.martinez@riwi.io",
    password: "uxui123",
  },
  {
    id: 10,
    name: "Mateo",
    role: "data analyst",
    email: "mateo.lopez@riwi.io",
    password: "data123",
  },
];

if (user) {
  const userParse = JSON.parse(user)
  console.log(userParse);
  
  app.innerHTML = `<p>Bienvenido ${userParse.name}</p>
    <button id="btn_logout" class="ml-2 bg-slate-900 text-white h-10 px-4">logout</button>
    `;

  document.querySelector("#btn_logout").addEventListener("click", () => {
    localStorage.removeItem('user')
    location.reload()
  });
} else {
  app.innerHTML = `<form id="form_login" class="bg-gray-100 grid w-full max-w-md rounded-x1 shadow-lg overflog-hidden ">
      <div class="grid gap-4 p-8">
        <div class="flex flex-col items-center gap-2 mb-2">
          <div class="bg-sky-400 rounded-full p-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 text-white" viewBox="0 0 24 24"
              fill="currentColor">
              <path
                d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold">Sign In</h2>
        </div>
        <input type="email" name="email" placeholder="Type Your Username" class="h-10 rounded-md bg-gray-200 pl-4" />


        <input type="password" name="password" placeholder="Type Your Password"
          class="h-10 rounded-md bg-gray-200 pl-4" />
        <button class="bg-sky-400 uppercase rounded-md text-white w-full h-10">login</button>
      </div>
    </form>`
    const formLogin = app.querySelector("#form_login")
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    const { email, password } = Object.fromEntries(new FormData(formLogin));

    const getUser = dataUser.filter((user) => user.email === email);
    const getUserFind = dataUser.find(user => user.email === email)

    console.log({ getUser, getUserFind });

    console.log(getUserFind);


    if (email === getUserFind.email && password === getUserFind.password) {
      app.innerHTML = `<p>Bienvenido ${getUserFind.name}</p>
    <button id="btn_logout" class="ml-2 bg-slate-900 text-white h-10 px-4">logout</button>
    `;
      document.querySelector("#btn_logout").addEventListener("click", () => {

      });
      store.saveData(getUserFind)
      store.login(getUserFind)
      console.log(store);

    } else {
      alert("datos erroneos");
    }
  });

}



