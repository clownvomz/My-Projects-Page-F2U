function openPost(evt, logName) {

  var i, main, loglink;

  main = document.getElementsByClassName("main");
  for (i = 0; i < main.length; i++) {
    main[i].style.display = "none";
  }

  loglink = document.getElementsByClassName("loglink");
  for (i = 0; i < loglink.length; i++) {
    loglink[i].className = loglink[i].className.replace(" active", "");
  }

  document.getElementById(logName).style.display = "block";
  evt.currentTarget.className += " active";
} 