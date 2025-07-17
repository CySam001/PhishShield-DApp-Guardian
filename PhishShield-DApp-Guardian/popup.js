chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  const url = tabs[0].url;
  chrome.runtime.sendMessage({ type: "CHECK_URL", url }, (response) => {
    const alertBox = document.getElementById("alert");
    if (response.threat) {
      alertBox.innerHTML = `<p class='warn'>Phishing threat detected: ${response.reason}</p>`;
    } else {
      alertBox.innerHTML = `<p class='safe'>This site looks safe.</p>`;
    }
  });
});