let nav = document.querySelector(".nav");

async function getData() {
  try {
    let response = await fetch("http://localhost:3000/menu");
    let menuData = await response.json();
    let result = menuData.map((item) => {
        
        // اگر زیرمنو داشت
        if (item.submenu && item.submenu.length > 0) {
       
          const subItems = item.submenu.map((sub) =>`
                <li><a href="${sub.href}">${sub.title}</a></li>
              `
            )
            .join("");
         

          return `
               <li><a href="${item.href}">${item.title}</a>
            <ul class="submenu">
               ${subItems}
            </ul>
        </li>
          `;
        } 
        // اگر زیرمنو نداشت
        else {
          return `
            <li><a href="${item.href}">${item.title}</a></li>
          `;
        }
      })
      .join("");

    // درج در منو
    nav.insertAdjacentHTML("afterbegin", result);
  } catch (err) {
    console.error( err.message);
  }
}


export default getData;
