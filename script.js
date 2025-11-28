   const MY_MSSV = "231A010321";
   const STORAGE_KEY = `tasks_${MY_MSSV}`;

   function initBookingSystem() {
       const grid = document.getElementById('cinema-grid');
       const countEl = document.getElementById('count');
       const totalEl = document.getElementById('total');
       const btnCheckout = document.getElementById('btn-checkout');

       const rows = 5;
       const cols = 8;
       const priceList = { standard: 50000, vip: 80000, sweetbox: 150000 };
       let selectedSeats = [];

       if (grid) { 
           for (let r = 0; r < rows; r++) {
               for (let c = 0; c < cols; c++) {
                   const seat = document.createElement('div');
                   seat.classList.add('seat');
                   
                   let type = 'standard';
                   let price = priceList.standard;
   
                   if (r >= 2 && r <= 3) {
                       type = 'vip';
                       price = priceList.vip;
                       seat.classList.add('vip');
                   } else if (r === 4) { 
                       type = 'sweetbox';
                       price = priceList.sweetbox;
                       seat.classList.add('sweetbox');
                   }
   
                   seat.dataset.row = r + 1;
                   seat.dataset.col = c + 1;
                   seat.dataset.price = price;
                   seat.dataset.type = type;

                   if (Math.random() < 0.2) {
                       seat.classList.add('sold');
                   }
   
                   seat.addEventListener('click', () => handleSeatClick(seat));
                   grid.appendChild(seat);
               }
           }
       }

       function handleSeatClick(seat) {
           if (seat.classList.contains('sold')) return; 
   
           if (seat.classList.contains('selected')) {
               seat.classList.remove('selected');
               selectedSeats = selectedSeats.filter(s => s !== seat);
           } else {
               if (selectedSeats.length >= 5) {
                   alert("Bạn chỉ được chọn tối đa 5 ghế!");
                   return;
               }
               seat.classList.add('selected');
               selectedSeats.push(seat);
           }
   
           updateInfo();
       }

       function updateInfo() {
           const total = selectedSeats.reduce((sum, seat) => sum + parseInt(seat.dataset.price), 0);
           countEl.innerText = selectedSeats.length;
           totalEl.innerText = total.toLocaleString();
       }

       if (btnCheckout) {
           btnCheckout.addEventListener('click', () => {
               if (selectedSeats.length === 0) {
                   alert("Vui lòng chọn ghế trước!");
                   return;
               }
               
               const modal = document.getElementById('modal-payment');
               const details = document.getElementById('ticket-details');
               
               let html = '<ul>';
               selectedSeats.forEach(s => {
                   html += `<li>Hàng ${s.dataset.row} - Ghế ${s.dataset.col} (${s.dataset.type}): ${parseInt(s.dataset.price).toLocaleString()}đ</li>`;
               });
               html += `</ul><hr><h3>Tổng: ${totalEl.innerText} VNĐ</h3>`;
               
               details.innerHTML = html;
               modal.classList.remove('hidden');
           });
   
           document.getElementById('btn-close-modal').addEventListener('click', () => {
               document.getElementById('modal-payment').classList.add('hidden');
           });
       }
   }
   
   function initTodoMatrix() {
       if (!document.querySelector('.matrix-board')) return;
   
       const mssvDisplay = document.getElementById('mssv-display');
       if(mssvDisplay) mssvDisplay.innerText = MY_MSSV;
   
       renderTasks();
   }
   
   function addTask() {
       const nameInput = document.getElementById('task-name');
       const priorityInput = document.getElementById('task-priority');
       const name = nameInput.value.trim();
       const priority = priorityInput.value;
   
       if (!name) {
           alert("Vui lòng nhập tên công việc");
           return;
       }

       let color = 'black';
       if (name.length > 10) {
           const lastDigit = parseInt(MY_MSSV.slice(-1)); 
           if (lastDigit % 2 === 0) {
               color = 'red';
           } else {
               color = 'blue';
           }
       }
   
       const newTask = {
           id: Date.now(),
           name: name,
           priority: priority,
           color: color
       };

       const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
       tasks.push(newTask);
       localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

       nameInput.value = '';
       renderTasks();
   }
   
   function renderTasks() {
       for (let i = 1; i <= 4; i++) {
           const list = document.getElementById(`list-${i}`);
           const header = list.querySelector('h3');
           list.innerHTML = ''; 
           if(header) list.appendChild(header);
       }
   
       const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
   
       tasks.forEach(task => {
           const div = document.createElement('div');
           div.classList.add('task-item');
           div.innerText = task.name;
           div.style.color = task.color; 
           
           const targetList = document.getElementById(`list-${task.priority}`);
           if(targetList) targetList.appendChild(div);
       });
   }