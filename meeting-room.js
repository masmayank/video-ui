
const urlParams = new URLSearchParams(window.location.search);
const meetingId = urlParams.get('meetingId');
const userName = urlParams.get('userName');
let myVideo = document.querySelector("#myVideo");
let localStream = '';
let peerVideo = document.querySelector("#peerVideo-1");
let displayMediaStreamConstraints = { video: true };

$(document).ready(function(){
  $("#meetingTitle").text(meetingId);
  $("#localUser").text(userName);
  navigator.mediaDevices.getUserMedia({
    video: {
      width: { min: 1024, max: 1920 },
      height: { min: 576, max: 1080 },
    },
    audio: false,
  })
  .then((stream) => {
    myVideo.srcObject = stream;
    myVideo.onloadedmetadata = function(e) {
      myVideo.play();
    };
    localStream = stream;
    peerVideo.srcObject = stream;
    peerVideo.onloadedmetadata = function(e) {
      peerVideo.play();
    };
  })
  .catch((err) => {
    console.log(err);
  });

  $("#inputMessage").on("keydown",function search(e) {
    if(e.keyCode == 13) {
        let message = '<div class="chat-content-reverse"> <div class="placeholder">M</div><div class="chat-text">'+
                      $('#inputMessage').val() +
                      '<span class="chat-desc">' + userName + ' '+ getCurrentTime(new Date()) +'</span></div></div>';
        $("#chatContainer").append(message);
        $("#inputMessage").val('');
    }
  });

  $(".regular").slick({
    dots: false,
    infinite: false,
    slidesToShow: 5,
    slidesToScroll: 5,
    responsive: [{
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3
        }
      }]
  });
    

});

function bottomButtonClick(bName){
  if(bName === "shareScreen"){
    invokeGetDisplayMedia((screen) => {
        addStreamStopListener(screen, () => {
        myVideo.srcObject = localStream;
        myVideo.onloadedmetadata = function(e) {
          myVideo.play();
        };
        $('#myVideo').addClass('my-video');
      });
      myVideo.srcObject = screen;
      myVideo.onloadedmetadata = function(e) {
        myVideo.play();
      };
      $('#myVideo').removeClass('my-video');

    });
  }
}

function invokeGetDisplayMedia(success, error){
  // @ts-ignore
  if (navigator.mediaDevices.getDisplayMedia) {
    // @ts-ignore
    navigator.mediaDevices.getDisplayMedia(displayMediaStreamConstraints).then(success).catch(error);
  }
  else {
      // @ts-ignore
      navigator.getDisplayMedia(displayMediaStreamConstraints).then(success).catch(error);
  }
}

function addStreamStopListener(stream, callback) {
  stream.addEventListener('ended', () => {
      callback();
      callback = () => {};
  }, false);
  stream.addEventListener('inactive', () => {
      callback();
      callback = () => {};
  }, false);
  stream.getTracks().forEach((track) => {
      track.addEventListener('ended', () => {
          callback();
          callback = () => {};
      }, false);
      track.addEventListener('inactive', () => {
          callback();
          callback = () => {};
      }, false);
  });
}
function getCurrentTime(date) {
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? '0'+minutes : minutes;
  var strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
}