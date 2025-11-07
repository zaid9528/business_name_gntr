 
 

 
        document.getElementById("get_business").addEventListener("click", myFunction);
          document.getElementById("clear_btn").addEventListener("click", function() {
            document.getElementById("input").value = "";
          });
        function myFunction() {
            function generate_adjective() {
                let a = "crazy";
                let b = "amazing";
                let c = "fire";
                let d = Math.floor(Math.random() * 3); 
                return d === 0 ? a : d === 1 ? b : c;
            }

            function generate_shop_name() {
                let a = "engine";
                let b = "food";
                let c = "garment";
                let d = Math.floor(Math.random() * 3);
                return d === 0 ? a : d === 1 ? b : c;
            }

            function generate_anotherword() {
                let a = "bros";
                let b = "limited";
                let c = "hub";
                let d = Math.floor(Math.random() * 3);
                return d === 0 ? a : d === 1 ? b : c;
            }

            // Generate and set the business name in the input field
            document.getElementById("input").value = `${generate_adjective()} ${generate_shop_name()} ${generate_anotherword()}`;
        }
   
