$(document).ready(function(){

    $("#joinSubmit").click(function(){
        if($("#inputName").val() == ''){
            alert("Please select user name");
        } else{
            // alert('go to meeting page.');
            window.location.href = "meeting-room.html?meetingId=" + escape( $("#inputMeetingId").val()) +
                                    "&userName=" + escape( $("#inputName").val());
        }
      });
  
  });