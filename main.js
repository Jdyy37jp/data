// small helpers: replace placeholders in file with your info
document.getElementById('year').textContent = new Date().getFullYear();

function scrollToContact(){
    document.getElementById('contact').scrollIntoView({behavior:'smooth', block:'center'});
}

function composeMail(evt){
    evt.preventDefault();
    const name = encodeURIComponent(document.getElementById('name').value || 'No name');
    const role = encodeURIComponent(document.getElementById('role').value || '');
    const msg = encodeURIComponent(document.getElementById('message').value || '');
    const to = 'dedekrossi46@gmail.com'; // change to your email
    const subject = encodeURIComponent(`[Portfolio] Opportunity from ${role || name}`);
    const body = encodeURIComponent(`Name: ${name}\nRole: ${role}\n\nMessage:\n${msg}`);
    // open user's mail client
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
}

function copyEmail(){
    const email = 'dedekrossi46@gmail.com';
    if(navigator.clipboard){
        navigator.clipboard.writeText(email).then(()=>alert('Email copied to clipboard'));
    }else{
        const t = document.createElement('textarea');
        t.value = email; document.body.appendChild(t); t.select();
        try{ document.execCommand('copy'); alert('Email copied to clipboard'); }catch(e){ alert(email); }
        t.remove();
    }
}

// --- Animation & reveal: intersection observer + progress bar animation
document.addEventListener('DOMContentLoaded', ()=> {
    const revealElems = [
        document.querySelector('.avatar'),
        document.getElementById('intro'),
        ...Array.from(document.querySelectorAll('.cta > *')),
        ...Array.from(document.querySelectorAll('.skill')),
        ...Array.from(document.querySelectorAll('.project'))
    ].filter(Boolean);

    // add initial utility class
    revealElems.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if(!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('visible');
            // special handling: skills -> animate inner progress
            if(el.classList.contains('skill')){
                const bar = el.querySelector('i');
                if(bar){
                    const target = bar.dataset.level || (bar.getAttribute('style')||'').match(/(\d+)%/)?.[1] || 80;
                    // small stagger per skill
                    const delay = (Array.from(el.parentElement.children).indexOf(el)) * 120;
                    setTimeout(()=> bar.style.width = `${target}%`, delay);
                    // mark visible class for the child skill
                    el.classList.add('visible');
                }
            }
            // projects: stagger thumbnails slightly
            if(el.classList.contains('project')){
                const thumb = el.querySelector('.thumb');
                if(thumb) thumb.style.transitionDelay = '90ms';
                el.classList.add('visible');
            }
            obs.unobserve(el);
        });
    }, {threshold:0.15});

    revealElems.forEach(el => io.observe(el));

    // ensure contact and aside cards reveal when scrolled
    document.querySelectorAll('article.card, aside .card, #contact, footer').forEach(el => {
        if(!el.classList.contains('reveal')) el.classList.add('reveal');
        io.observe(el);
    });

    // small entrance for header links
    document.querySelectorAll('nav a').forEach((a,i)=>{
        a.style.opacity = 0;
        setTimeout(()=> { a.style.transition = 'opacity 480ms var(--ease)'; a.style.opacity = 1; }, 120 * i);
    });
});