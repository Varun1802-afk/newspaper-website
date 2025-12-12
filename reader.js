const BTN = [...document.getElementsByTagName("button")];
BTN.forEach(element => {
    element.addEventListener("click",()=>{
        fetchNews(element.innerHTML);
        
    })
});

const API_KEY = `HCH39du69yy3Jm6lzDxeaj`;
async function fetchNews(category) {
    const url = `https://news.fcsapi.com/api/news?access_key=${API_KEY}&category=${category}
`;
 document.getElementsByClassName("result")[0].innerHTML=""; 
    try {
        const response = await fetch(url);
        const data = await response.json();
        showNews(data);
        
    } catch (err) {
        console.error("Error fetching news:", err);
        return [];
    }
}

function showNews(data) {
    const response = data.response;
    var count = 0;
    response.forEach(e=>{
        const obj = {
            url:e.image.img,
            alt:e.image.alt,
            title:e.author,
            dis:e.description
        }
        count++;
        if(count<15){
            renderNews(obj);
        }
    })
    // console.log(response);
    
}
function renderNews(newsData) {
    const news = document.getElementsByClassName("result")[0];
    
    const img = document.createElement("img");
    img.src=newsData.url;
    img.alt=newsData.alt;
    const heading = document.createElement("h1");
    heading.innerHTML=newsData.title;
    const dis = document.createElement("p");
    dis.innerHTML = newsData.dis;
    const card = document.createElement("div");
    card.classList.add("news");
    card.appendChild(img);
    card.appendChild(heading);
    card.appendChild(dis);
    news.appendChild(card);
    
}