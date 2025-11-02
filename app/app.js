let products = JSON.parse(localStorage.getItem("wasteStopProducts")||"[]");
let settings = {reminderDays:7};

function daysUntilISO(dateISO){
  if(!dateISO) return Infinity;
    const t0 = Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate());
      const d = new Date(dateISO);
        const t1 = Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
          return Math.ceil((t1-t0)/(1000*60*60*24));
          }

          function saveProducts(){localStorage.setItem("wasteStopProducts",JSON.stringify(products));}
          function renderList(){
            const list=document.getElementById("productList"); list.innerHTML=""; let soonCount=0,expiredCount=0;
              products.forEach((p,i)=>{
                  const days=daysUntilISO(p.expiry);
                      let cls='ok'; if(days<=0){cls='expired';expiredCount++;} else if(days<=settings.reminderDays){cls='soon';soonCount++;}
                          const node=document.createElement("div"); node.className=`item ${cls} card`;
                              node.innerHTML=`<strong>${p.name||"-"}</strong><br>EAN: ${p.barcode||"-"} | Preis: €${p.price||"0.00"} | Menge: ${p.quantity||0}<br>MHD: ${p.expiry||"-"} (${days===Infinity?"-":days+" Tage"})<br>
                                  <button onclick="editProduct(${i})">✏️</button> <button onclick="deleteProduct(${i})">🗑️</button>`;
                                      list.appendChild(node);
                                        });
                                          document.getElementById("stats").innerText=`Warnungen: ${soonCount} | Abgelaufen: ${expiredCount} | Gesamt: ${products.length}`;
                                          }

                                          function addProduct(){
                                            const p={barcode:document.getElementById("barcode").value,name:document.getElementById("name").value,
                                              price:parseFloat(document.getElementById("price").value)||0,quantity:parseInt(document.getElementById("quantity").value)||0,
                                                delivery:document.getElementById("delivery").value,batch:document.getElementById("batch").value,expiry:document.getElementById("expiry").value,
                                                  notified:false,expiredAlerted:false};
                                                    if(!p.barcode||!p.name||!p.expiry||!p.quantity){alert("Bitte mindestens Barcode, Name, MHD und Menge angeben!");return;}
                                                      products.push(p); saveProducts(); renderList(); clearForm();
                                                      }

                                                      function clearForm(){["barcode","name","price","quantity","delivery","batch","expiry"].forEach(id=>document.getElementById(id).value="");}
                                                      function deleteProduct(i){products.splice(i,1);saveProducts();renderList();}
                                                      function editProduct(i){const p=products[i];document.getElementById("barcode").value=p.barcode;document.getElementById("name").value=p.name;document.getElementById("price").value=p.price;document.getElementById("quantity").value=p.quantity;document.getElementById("delivery").value=p.delivery;document.getElementById("batch").value=p.batch;document.getElementById("expiry").value=p.expiry;products.splice(i,1);saveProducts();renderList();}

                                                      function checkReminders(){
                                                        const alarm=document.getElementById("alarmSound"); products.forEach(p=>{const days=daysUntilISO(p.expiry);
                                                          if(days<=0&&!p.expiredAlerted){p.expiredAlerted=true;alarm.play().catch(()=>{});alert(`${p.name} ist abgelaufen (${p.expiry})`);}
                                                            else if(days<=settings.reminderDays&&!p.notified){p.notified=true;alert(`${p.name} läuft in ${days} Tagen ab (${p.expiry})`);}});
                                                              saveProducts(); renderList();
                                                              }
                                                              window.addEventListener("load",()=>{renderList();checkReminders();});