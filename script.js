// EDIT MATERI DAN INFOGRAFIS DI BAGIAN INI
const presentations = [
 {title:"Materi 1 — Baris dan deret",description:"Pengertian barisan dan deret, pola bilangan, barisan aritmetika dan geometri, serta perhitungan jumlah suku.",file:"file:///Users/none/Downloads/Barisan%20dan%20Deret%20(1).pdf"},
 {title:"Materi 2 - Trigonometri dan Sistem Koordinat",description:"Konsep dasar trigonometri, perbandingan sudut, identitas trigonometri, serta pengenalan sistem koordinat Kartesius.",file:"file:///Users/none/Downloads/Trigonometri%20dan%20Sistem%20Koordinat.pdf"},
 {title:"Materi 3 - Matriks",description:"Pengertian matriks, jenis-jenis matriks, operasi penjumlahan dan perkalian, determinan, serta invers matriks.",file:"file:///Users/none/Downloads/Matriks.pdf"},
 {title:"Materi 4 - Logika Matematika",description:"Pernyataan, kata hubung logika, kuantor, dan penarikan kesimpulan.",file:"file:///Users/none/Downloads/Logika%20Matematika.pdf"},
 {title:"Materi 5 - Penerapan Matematika dalam Teknologi Informasi",description:"Pemanfaatan konsep matematika dalam teknologi informasi, seperti algoritma, pemrograman, pengolahan data, dan sistem komputer.",file:"file:///Users/none/Downloads/Penerapan%20Matematika%20dalam%20TI%20-%20Tema%20IT.pdf"},
 {title:"Materi 6 - Aplikasi Matematika",description:"Penerapan konsep matematika untuk menyelesaikan berbagai permasalahan dalam kehidupan sehari-hari dan bidang teknologi.",file:"file:///Users/none/Downloads/Aplikasi%20Matematika%20(1).pdf"}
];
const infographics = [
 {title:"Sistem Bilangan dan Aljabar",file:"file:///Users/none/Downloads/matematika11.jpeg"},
 {title:"Sistem Persamaan Linear",file:"file:///Users/none/Downloads/matematika10.jpeg"},{title:"Pangkat dan Akar",file:"file:///Users/none/Downloads/matematika9.jpeg"},{title:"Persamaan dan Pertidaksamaan",file:"file:///Users/none/Downloads/matematika8.jpeg"},
 {title:"Sistem Pertidaksamaan Linear",file:"file:///Users/none/Downloads/matematika12.jpeg"},{title:"Grafik Fungsi Linear dan Kuadrat",file:"file:///Users/none/Downloads/matematika7.jpeg"},{title:"Grafik Fungsi Ekspinen dan Logaritma",file:"file:///Users/none/Downloads/matematika6.jpeg"},
 {title:"Barisan dan Deret",file:"file:///Users/none/Downloads/matematika.jpeg"},{title:"Trigonometri dan Sistem Koordinat",file:"file:///Users/none/Downloads/matematika2.jpeg"},{title:"Matriks",file:"file:///Users/none/Downloads/matematika4.jpeg"},
 {title:"Logika Matematika",file:"file:///Users/none/Downloads/matematika5.jpeg"},{title:"Penerapan Matematika dalam Teknologi Informasi",file:"file:///Users/none/Downloads/matematika13.jpeg"},{title:"Aplikasi Matematika",file:"file:///Users/none/Downloads/matematika3.jpeg"}
];

const presentationGrid=document.querySelector("#presentationGrid");
presentations.forEach((item,i)=>{
 const card=document.createElement("article");card.className="presentation-card";
 const ext=item.file?item.file.split(".").pop().toUpperCase():"KOSONG";
 card.innerHTML=`<div class="file-head"><div class="file-icon">▤</div><span class="file-type">${ext}</span></div><h3>${item.title}</h3><p>${item.description}</p><div class="card-actions">${item.file?`<button class="small-btn main" data-open="${i}">Buka materi ↗</button><a class="small-btn" href="${item.file}" download>Unduh</a>`:`<span class="small-btn">Slot siap diisi</span>`}</div>`;
 presentationGrid.appendChild(card);
});
presentationGrid.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;const f=presentations[Number(b.dataset.open)].file;if(f.toLowerCase().endsWith(".pdf"))window.open(f,"_blank","noopener");else alert("Untuk pratinjau browser, simpan atau ekspor presentasi sebagai PDF terlebih dahulu.");});

const grid=document.querySelector("#infographicGrid"),box=document.querySelector("#lightbox"),big=document.querySelector("#lightboxImage");
infographics.forEach((item,i)=>{
 const card=document.createElement("article");card.className="info-card";
 card.innerHTML=`${item.file?`<div class="info-image"><img src="${item.file}" alt="${item.title}" loading="lazy"></div>`:`<div class="info-image"><div class="placeholder"><strong>▧</strong><small>AREA GAMBAR ${String(i+1).padStart(2,"0")}</small></div></div>`}<div class="info-caption"><b>${item.title}</b><span>${String(i+1).padStart(2,"0")}/13</span></div>`;
 if(item.file)card.addEventListener("click",()=>{big.src=item.file;document.querySelector("#lightboxCaption").textContent=item.title;box.classList.add("open");box.setAttribute("aria-hidden","false");});
 grid.appendChild(card);
});
function closeBox(){box.classList.remove("open");box.setAttribute("aria-hidden","true");big.src="";}
document.querySelector("#closeLightbox").addEventListener("click",closeBox);box.addEventListener("click",e=>{if(e.target===box)closeBox();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox();});
const menu=document.querySelector("#menuButton"),nav=document.querySelector("#navigation");menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const links=[...document.querySelectorAll(".nav-link")],sections=links.map(a=>document.querySelector(a.getAttribute("href")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>s&&observer.observe(s));document.querySelector("#year").textContent=new Date().getFullYear();
