const themes = [
    {
      name: "light",
      message: "Let there be light!<br><br>Light theme is on."
    },
    {
      name: "dark",
      message: "Are you afraid of the dark?<br><br>Dark theme is on."
    },
    {
      name: "sunny",
      message: "Sunny days ahead!<br><br>Sunny theme is on."
    },
    {
      name: "blue",
      message: "I've got the blues!<br><br>Blue theme is on."
    }
  ];
  
  const themeSwitcherBtn = document.getElementById("theme-switcher-button");
  const themeDropdown = document.getElementById("theme-dropdown");
  
  themeSwitcherBtn.addEventListener("click", () => {
    
    if(themeDropdown.hidden === true){
      themeDropdown.hidden = false;
      themeSwitcherBtn.setAttribute("aria-expanded", "true");
    }else {
      themeDropdown.hidden = true;
      themeSwitcherBtn.setAttribute("aria-expanded", "false");
    }
  });
  
  const menuItems = document.querySelectorAll('[role="menuitem"]');
  const body = document.querySelector("body");
  
  const stat = document.getElementById("status");
  
  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      themes.forEach(themeObj => {

        if(`theme-${themeObj.name}` !== item.id){
          body.classList.remove(`theme-${themeObj.name}`);
        }

        if(`theme-${themeObj.name}` === item.id) {
          stat.innerHTML = `<p>${themeObj.message}</p>`;
          stat.classList.remove("dark-theme-font-color", "light-theme-font-color");
            if (themeObj.name === "dark" || themeObj.name === "blue") {
                stat.classList.add("dark-theme-font-color");
                } else {
                stat.classList.add("light-theme-font-color");
            }
        }
        body.classList.add(item.id);
      });
      themeDropdown.hidden = true;
      themeSwitcherBtn.setAttribute("aria-expanded", "false");
    });
  });
  