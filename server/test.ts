// const profirst = true
 //  (function pro() {
  //   console.log("pro")
  //  })();

  //  (function con(){
  //   console.log("con")
  //  })();
  
function test(profirst: boolean) {
 

  function pro() {
    console.log("pro");
  }

  function con() {
    console.log("con");
  }

  profirst ? (pro(), con()) : (con(), pro());
}

console.log(test(false));
