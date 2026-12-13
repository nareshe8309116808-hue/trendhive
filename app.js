const defaults=[
 {name:'Wireless Sound Headphones',category:'Tech',price:'$49.99',badge:'Bestseller',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop',link:'#'},
 {name:'Smart Ambient Lamp',category:'Home',price:'$32.99',badge:'Trending',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&auto=format&fit=crop',link:'#'},
 {name:'Glow Skin Essentials',category:'Beauty',price:'$24.99',badge:'Popular',image:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&auto=format&fit=crop',link:'#'},
 {name:'Portable Mini Projector',category:'Tech',price:'$89.99',badge:'Hot find',image:'https://images.unsplash.com/photo-1568386453619-84c3ff4b43c5?w=700&auto=format&fit=crop',link:'#'}
];
const defaultVideos=[
 {title:'The gadget upgrade everyone is sharing',image:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&auto=format&fit=crop',link:'#'},
 {title:'Small home finds with a big impact',image:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700&auto=format&fit=crop',link:'#'},
 {title:'Five essentials for your daily routine',image:'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&auto=format&fit=crop',link:'#'}
];
function getData(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
const products=getData('trendhive_products',defaults);const videos=getData('trendhive_videos',defaultVideos);
function renderProducts(category='All'){
 const grid=document.getElementById('productGrid');const filtered=category==='All'?products:products.filter(p=>p.category===category);grid.innerHTML=filtered.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.badge||'Trending'}</span></div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><div class="product-meta"><strong>${p.price}</strong><a href="${p.link||'#'}" target="_blank" rel="nofollow sponsored noopener" aria-label="View ${p.name}">→</a></div></div></article>`).join('')||'<p>No products in this category yet.</p>';}
function renderVideos(){document.getElementById('videoGrid').innerHTML=videos.map(v=>`<a class="video-card" href="${v.link||'#'}" target="_blank" rel="noopener"><img src="${v.image}" alt="${v.title}" loading="lazy"><span class="play">▶</span><strong class="video-title">${v.title}</strong></a>`).join('')}
renderProducts();renderVideos();
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.category;document.querySelectorAll('[data-category]').forEach(b=>b.classList.toggle('active',b.dataset.category===category&&b.classList.contains('category')));renderProducts(category)}));
document.querySelectorAll('.filter-tabs button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter-tabs button').forEach(b=>b.classList.remove('active'));button.classList.add('active');renderProducts(button.dataset.category)}));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();e.currentTarget.innerHTML='<p style="margin:10px 18px;color:#1d5a42;font-weight:700">You’re on the list — welcome to the hive!</p>'});
