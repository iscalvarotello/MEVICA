window.onload = ()=>{
    const image = document.querySelector('.profile-container');
    const iframe = document.getElementById('image-picker-iframe');

    if (iframe) {
        iframe.contentWindow?.document?.getElementById('image-picker-change-input')?.addEventListener('change2', ()=>{
            document.querySelector('.iframe-container button')?.click();
        })
    }

    image.addEventListener('click', ()=>{
        const con = document.querySelector('.iframe-container');
        con.style.display='flex';

        if (!iframe) return

        iframe.contentWindow?.document?.getElementById('image-picker-file-input')?.click()
    });

    document.querySelector('.iframe-container button')
        .addEventListener('click', ()=>{
            document.querySelector('.iframe-container').style.display='none';
    })
}