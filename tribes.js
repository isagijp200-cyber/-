// tribes.js - 30 قبيلة تابعة لإمبراطورية إنفينيتي

const tribesData = [
    { name: "𝑱𝑼𝑳𝑰𝑼𝑺", image: "https://files.catbox.moe/hio1di.png", founder: "الإمبراطور AIZEN", members: 2150 },
    { name: "𝑴𝑨𝑹𝑰𝑵𝑬", image: "https://files.catbox.moe/ggtoff.png", founder: "الإمبراطور MIHAWK", members: 3250 },
    { name: "𝑨𝑺𝑰𝑬𝑳𝑨𝑵𝑫", image: "https://files.catbox.moe/ufsrea.png", founder: "نائب الإمبراطور SUNG", members: 1840 },
    { name: "𝑲𝑹𝑨𝑲𝑬𝑵", image: "https://files.catbox.moe/qiqpt7.png", founder: "المستشار AYANOKOUJI", members: 1560 },
    { name: "𝑻𝑯𝑨𝑰𝑳𝑨𝑵𝑫", image: "https://files.catbox.moe/pfeolt.png", founder: "الإمبراطور AIZEN", members: 2780 },
    { name: "𝑱𝑼𝑱𝑼𝑻𝑺𝑼", image: "https://files.catbox.moe/ks0ss0.png", founder: "الإمبراطور MIHAWK", members: 1930 },
    { name: "𝑻𝑶𝑲𝒀𝑶", image: "https://files.catbox.moe/j0bj0a.png", founder: "نائب الإمبراطور SUNG", members: 1670 },
    { name: "𝑫𝑹𝑨𝑮𝑶𝑵", image: "https://files.catbox.moe/2lnsrh.png", founder: "المستشار AYANOKOUJI", members: 2420 },
    { name: "𝑶𝑻𝑨𝑲𝑼", image: "https://files.catbox.moe/dpyya3.png", founder: "الإمبراطور AIZEN", members: 1890 },
    { name: "𝑨𝑺𝑻𝑨𝑹𝒁", image: "https://files.catbox.moe/qd4w8s.png", founder: "الإمبراطور MIHAWK", members: 1350 },
    { name: "𝑯𝑬𝑹𝑶", image: "https://files.catbox.moe/sqhcuf.png", founder: "نائب الإمبراطور SUNG", members: 2240 },
    { name: "𝑪𝑹𝒀𝑺𝑻𝑨𝑳", image: "https://files.catbox.moe/veub8q.png", founder: "المستشار AYANOKOUJI", members: 1720 },
    { name: "𝑫𝑬𝑴𝑶𝑵", image: "https://files.catbox.moe/rjvoom.png", founder: "الإمبراطور AIZEN", members: 2080 },
    { name: "𝑹𝑨𝑮𝑵𝑨𝑹𝑶𝑲", image: "https://files.catbox.moe/78ndyy.png", founder: "الإمبراطور MIHAWK", members: 1460 },
    { name: "𝑶𝑪𝑯𝑰𝑯𝑨", image: "https://files.catbox.moe/fmzgt3.png", founder: "نائب الإمبراطور SUNG", members: 1970 },
    { name: "𝑾𝑰𝑵𝑫 𝑩𝑹𝑬𝑨𝑲𝑬𝑹", image: "https://files.catbox.moe/fz2rux.jpg", founder: "المستشار AYANOKOUJI", members: 1630 },
    { name: "𝑨𝑲𝑨𝑻𝑺𝑼𝑲𝑰", image: "https://files.catbox.moe/wuopu6.jpg", founder: "الإمبراطور AIZEN", members: 2310 },
    { name: "𝑩𝑳𝑬𝑨𝑪𝑯", image: "https://files.catbox.moe/kwco11.jpg", founder: "الإمبراطور MIHAWK", members: 1850 },
    { name: "𝑲𝑰𝑵𝑶𝑯𝑨", image: "https://files.catbox.moe/sxjnmi.jpg", founder: "نائب الإمبراطور SUNG", members: 2540 },
    { name: "𝑻𝑶𝑲𝒀𝑶 𝑹𝑬𝑽𝑬𝑵𝑮𝑬𝑹𝑺", image: "https://files.catbox.moe/drstu9.jpg", founder: "المستشار AYANOKOUJI", members: 1490 },
    { name: "𝑫𝑹𝑨𝑮𝑶𝑵 𝑩𝑨𝑳𝑳", image: "https://files.catbox.moe/7j3akg.jpg", founder: "الإمبراطور AIZEN", members: 3120 },
    { name: "𝑶𝑵𝑬 𝑷𝑰𝑬𝑪𝑬", image: "https://files.catbox.moe/svrqso.jpg", founder: "الإمبراطور MIHAWK", members: 3670 },
    { name: "𝑫𝑹.𝑺𝑻𝑶𝑵𝑬", image: "https://files.catbox.moe/t3906q.jpg", founder: "نائب الإمبراطور SUNG", members: 1280 },
    { name: "𝑺𝑶𝑳𝑶 𝑳𝑬𝑽𝑬𝑳𝑰𝑵𝑮", image: "https://files.catbox.moe/ytnmjb.jpg", founder: "المستشار AYANOKOUJI", members: 2910 },
    { name: "𝑫𝑬𝑨𝑻𝑯 𝑵𝑶𝑻𝑬", image: "https://files.catbox.moe/wqgu84.jpg", founder: "الإمبراطور AIZEN", members: 1760 },
    { name: "𝑯𝑼𝑵𝑻𝑬𝑹 𝑿 𝑯𝑼𝑵𝑻𝑬𝑹", image: "https://files.catbox.moe/asgyft.jpg", founder: "الإمبراطور MIHAWK", members: 2030 },
    { name: "𝑨𝑻𝑻𝑨𝑪𝑲 𝑶𝑵 𝑻𝑰𝑻𝑨𝑵", image: "https://files.catbox.moe/0nubmg.jpg", founder: "نائب الإمبراطور SUNG", members: 2680 },
    { name: "𝑽𝑰𝑵𝑳𝑨𝑵𝑫", image: "https://files.catbox.moe/ijykhx.jpg", founder: "المستشار AYANOKOUJI", members: 1410 },
    { name: "𝑭𝑨𝑳𝑪𝑶𝑵", image: "https://files.catbox.moe/hang7b.png", founder: "الإمبراطور AIZEN", members: 1590 },
    { name: "𝑷𝑯𝑶𝑬𝑵𝑰𝑿", image: "https://files.catbox.moe/jsivwo.jpg", founder: "الإمبراطور MIHAWK", members: 1880 }
];

// عرض القبائل في الصفحة
function loadTribes() {
    const grid = document.getElementById('tribesGrid');
    if (!grid) return;
    
    grid.innerHTML = tribesData.map(tribe => `
        <div class="tribe-card">
            <div class="tribe-image">
                <img src="${tribe.image}" alt="${tribe.name}">
            </div>
            <h3 class="tribe-name">${tribe.name}</h3>
            <p class="tribe-founder">👑 المؤسس: ${tribe.founder}</p>
            <div class="tribe-members">
                👥 عدد الأعضاء: <span>${tribe.members.toLocaleString()}</span>
            </div>
        </div>
    `).join('');
}

// تحميل القبائل عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', loadTribes);