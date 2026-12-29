/* Website version only: offline use and installing as an app. */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(() => {
  const box = document.createElement('div'), b = document.createElement('button'), n = document.createElement('p'); box.className = 'acts'; box.style.cssText = 'max-width:1200px;margin:0 auto;padding:0 20px 40px'; b.type = 'button'; b.className = 'alt'; b.textContent = 'Save for offline use (about 13 MB)'; n.className = 'note'; n.setAttribute('role', 'status'); box.append(b, n); document.getElementById('hub').append(box);
  const done = () => { b.hidden = true; n.textContent = 'Ready for offline use on this device.'; try { localStorage.setItem('nsor3-offline', '1'); } catch (e) { } };
  try { if (localStorage.getItem('nsor3-offline')) b.textContent = 'Check offline files'; } catch (e) { }
  b.onclick = async () => { b.disabled = true; n.textContent = 'Saving...'; (await navigator.serviceWorker.ready).active.postMessage('save'); };
  navigator.serviceWorker.addEventListener('message', e => { if (e.data.failed) { b.disabled = false; n.textContent = 'Could not save everything. Check your connection and try again.'; } else if (e.data.saved === e.data.of) done(); else n.textContent = `Saving ${e.data.saved} of ${e.data.of}`; });
  let ask = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; const i = document.createElement('button'); i.type = 'button'; i.textContent = 'Install as an app'; i.onclick = () => { ask.prompt(); i.remove(); }; box.prepend(i); });
}).catch(e => console.warn('Offline support is not available', e));
