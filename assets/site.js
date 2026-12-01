(function(){var t=document.querySelector('.navtoggle'),n=document.getElementById('navlinks');
if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');});}
document.querySelectorAll('.navdrop').forEach(function(b){b.addEventListener('click',function(){var m=b.nextElementSibling;if(m){var s=m.style.display==='grid';m.style.display=s?'':'grid';b.setAttribute('aria-expanded',s?'false':'true');}});});
})();