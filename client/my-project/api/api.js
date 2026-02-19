
const API_URL = "http://localhost:3006";
export async function addData(score) {
    try {
        const res = await fetch(API_URL + "/api/scores", {
            headers: {
                "content-type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({ score })
        })
        const json = await res.json();
        return json;
    } catch (err) {

    }

}
export async function getData() {
    try {
        const res = await fetch(API_URL + "/api/fiftyrows", {
            headers: {
                "content-type": "application/json"
            },
            method: "GET",
            
        })
        const json = await res.json();
        return json;
    } catch (err) {

    }

}


