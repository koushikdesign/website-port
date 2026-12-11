const videoDialog = document.querySelector('.play-video-dialog');
const videoFrame = videoDialog.querySelector('.play-video-dialog-frame');
const expandedVideo = videoFrame.querySelector('iframe');
const closeVideoButton = videoDialog.querySelector('.play-video-close');

document.querySelectorAll('.play-video').forEach((card) => {
    const openVideo = () => {
        const preview = card.querySelector('iframe');
        const [width, height] = card.style.aspectRatio.split('/').map(Number);
        const ratio = width / height;
        const maxWidth = Math.min(window.innerWidth * 0.82, window.innerHeight * 0.75 * ratio);

        videoFrame.style.width = `${Math.floor(maxWidth)}px`;
        videoFrame.style.aspectRatio = `${width} / ${height}`;

        const source = new URL(preview.src);
        source.searchParams.set('autoplay', '1');
        source.searchParams.set('muted', '1');
        source.searchParams.set('loop', '1');
        source.searchParams.set('controls', '0');
        expandedVideo.title = preview.title;
        videoDialog.showModal();
        expandedVideo.src = source.toString();
    };

    card.addEventListener('click', openVideo);
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openVideo();
        }
    });
});

closeVideoButton.addEventListener('click', () => videoDialog.close());

videoDialog.addEventListener('click', (event) => {
    if (event.target === videoDialog) videoDialog.close();
});

videoDialog.addEventListener('close', () => {
    expandedVideo.removeAttribute('src');
});
