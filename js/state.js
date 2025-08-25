export function saveReq(data) {
    localStorage.setItem("req", JSON.stringify(data));
}

export async function loadReq() {
    const row = localStorage.getItem("req");
    let data;
    if (row) {
        data = JSON.parse(row);
    } else {
        const url = "https://newsapi.org/v2/everything?q=tesla&from=2025-07-25&sortBy=publishedAt&apiKey=909d9728fb8c4e748890248453d9273e";
        const res = await fetch(url);
        data = await res.json();
        saveReq(data);
    }
    return data;
}