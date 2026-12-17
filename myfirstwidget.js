
class MyFirstWidget extends HTMLElement {

    constructor() {
      super();
  
      this.attachShadow({ mode: "open" });
    }
  
    connectedCallback() {
  
      this.shadowRoot.innerHTML = `
        <style>
          .container {
            padding: 20px;
            border-radius: 10px;
            background: #0A2B4C;
            color: white;
            font-family: Arial;
            text-align: center;
          }
  
          button {
            padding: 10px 20px;
            background: #107E3E;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
        </style>
  
        <div class="container">
          <h2>My First SAC Widget</h2>
  
          <p id="message">
            Welcome to Custom Widget Development!
          </p>
  
          <button id="myButton">
            Click Me
          </button>
        </div>
      `;
  
      this.shadowRoot
        .querySelector("#myButton")
        .addEventListener("click", () => {
  
          this.shadowRoot
            .querySelector("#message")
            .textContent = "Button clicked successfully!";
  
        });
    }
  }
  
  customElements.define(
    "my-first-widget",
    MyFirstWidget
  );
  