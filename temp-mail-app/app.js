const API_BASE = "https://api.mail.tm";

const emailAddress =
document.getElementById("emailAddress");

const generateBtn =
document.getElementById("generateBtn");

const statusBox =
document.getElementById("status");

function randomString(length){
const chars =
"abcdefghijklmnopqrstuvwxyz0123456789";

```
let result = "";

for(let i=0;i<length;i++){
    result += chars[
        Math.floor(
            Math.random()*chars.length
        )
    ];
}

return result;
```

}

async function getDomain(){

```
const res =
await fetch(
    API_BASE + "/domains"
);

const data =
await res.json();

return data["hydra:member"][0].domain;
```

}

async function createMailbox(){

```
try{

    statusBox.textContent =
    "생성 중...";

    const domain =
    await getDomain();

    const email =
    randomString(10)
    + "@"
    + domain;

    const password =
    randomString(12);

    const createRes =
    await fetch(
        API_BASE + "/accounts",
        {
            method:"POST",
            headers:{
                "Content-Type":
                "application/json"
            },
            body:JSON.stringify({
                address:email,
                password:password
            })
        }
    );

    if(!createRes.ok){
        throw new Error(
            "계정 생성 실패"
        );
    }

    emailAddress.value =
    email;

    statusBox.textContent =
    "생성 완료";

}catch(error){

    console.error(error);

    statusBox.textContent =
    "오류 발생";

}
```

}

generateBtn.addEventListener(
"click",
createMailbox
);
