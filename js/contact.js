function isWebLink(url) {
    try { return ['https:', 'http:'].includes(new URL(url).protocol); }
    catch { return false; }
}

function setupProfile() {
    const mail = document.querySelector('#mail');
    mail.textContent = profile.email;
    mail.href = 'mailto:' + profile.email;
    const phone = document.querySelector('#phone');
    phone.textContent = profile.phone;
    phone.href = 'tel:' + profile.phone.replaceAll(' ', '');
    const whatsapp = 'https://wa.me/' + profile.phone.replace(/\D/g, '');
    document.querySelector('#whatsapp').href = whatsapp;

    document.querySelector('#copy').onclick = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            Toast.show('Email address copied');
        } catch {
            const range = document.createRange();
            range.selectNodeContents(mail);
            const selection = getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            Toast.show('Email selected. Use Copy to save it.', 'info');
        }
    };

    for (const group of document.querySelectorAll('.profile-links')) {
        const links = { GitHub: profile.github, LinkedIn: profile.linkedin, X: profile.x };
        for (const [label, url] of Object.entries(links)) {
            if (!isWebLink(url)) continue;
            const link = document.createElement('a');
            link.textContent = label + ' ↗';
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener';
            group.append(link);
            group.hidden = false;
        }
    }
    if (profile.resume && (isWebLink(profile.resume) || profile.resume.startsWith('assets/'))) {
        const button = document.querySelector('#secondary');
        button.href = profile.resume;
        button.download = '';
        button.textContent = 'Download CV';
    }

    const form = document.querySelector('#contact-form');
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = false;
    form.addEventListener('input', () => { status.textContent = ''; });
    form.addEventListener('submit', event => {
        event.preventDefault();
        const draft = emailDraft(mail.href, new FormData(form));
        status.textContent = 'Press Send in your email app. If it didn’t open, copy my email address or use WhatsApp.';
        window.location.href = draft;
    });
}

function emailDraft(recipient, data) {
    const subject = data.get('subject').trim().replace(/[\r\n]+/g, ' ');
    const body = [data.get('message').trim(), '', data.get('name').trim(), data.get('email').trim()].join('\r\n');
    return recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
