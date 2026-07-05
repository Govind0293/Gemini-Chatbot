const chatContainer = document.getElementById("chat-container");

const messageInput = document.getElementById("message");

const sendButton = document.getElementById("send-btn");

function addMessage(text, role){

    const div = document.createElement("div");

    div.className = "message " + role;

    div.innerHTML = marked.parse(text);

    chatContainer.appendChild(div);

    chatContainer.scrollTop = chatContainer.scrollHeight;

}

async function loadHistory(){

    const response = await fetch("/history");

    const history = await response.json();

    chatContainer.innerHTML = "";

    history.forEach(msg=>{

        addMessage(
            msg.content,
            msg.role === "user" ? "user" : "bot"
        );

    });

}

async function sendMessage(){

    const message = messageInput.value.trim();

    if(message==="")
        return;

    addMessage(message,"user");

    messageInput.value="";

    const response = await fetch("/chat",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            message:message

        })

    });

    const data = await response.json();

    addMessage(data.response,"bot");

}


document.querySelectorAll("pre code").forEach(block=>{
    hljs.highlightElement(block);
});

function addCopyButtons(){

    document.querySelectorAll("pre").forEach(pre=>{

        if(pre.querySelector("button"))
            return;

        const btn=document.createElement("button");

        btn.innerText="Copy";

        btn.className="copy-btn";

        btn.onclick=()=>{

            navigator.clipboard.writeText(
                pre.querySelector("code").innerText
            );

            btn.innerText="Copied!";

            setTimeout(()=>{
                btn.innerText="Copy";
            },1500);

        };

        pre.appendChild(btn);

    });

}

messageInput.addEventListener("keydown",function(e){

    if(e.key==="Enter" && !e.shiftKey){

        e.preventDefault();

        sendMessage();

    }

});

loadHistory();