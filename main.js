


  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('button');
  let current = "0";

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.textContent;

      if (!isNaN(val) || val === ".") { 
        if (current === "0") current = val;
        else current += val;
        display.textContent = current;
      }
      else if (val === "C" || val === "CE") {
        current = "0";
        display.textContent = current;
      }
      else if (val === "⌫") {
        current = current.slice(0, -1);   
        if (current === "" || current === "-") current = "0";
        display.textContent = current;
      }
      else if (val === "=") {
        try {
          current = eval(current.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-"));
          display.textContent = current;
        } catch {
          display.textContent = "Error";
          current = "0";
        }
      }
      else {
        current += val.replace("×","*").replace("÷","/").replace("−","-");
        display.textContent = current;
      }
    });
  });
 