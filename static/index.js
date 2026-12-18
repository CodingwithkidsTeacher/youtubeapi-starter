//=============================
// Your code goes here

//===================================

// Starter code starts here

      function search(e) {
        // use preventDefault() to stop form actually submitting
        e.preventDefault();

        // create a search request using the Data API;
        var request = gapi.client.youtube.search.list({
          // set what kind of data the response will include
          part: 'snippet',
          // set the number of results that will be returned
          maxResults: 10,
          // set the search query to search for
          q: searchTerm.value
        });

        // send the request, and specify a function to run when the response returns
        request.execute(onSearchResponse);
      }

      // This function automatically has the response passed in as a parameter
      function onSearchResponse(response) {
        // Empty the <section> element
        while (section.firstChild) {
            section.removeChild(section.firstChild);
        }

        // Store the actual results of the search in a variable
        var results = response.items;

        // loop through the results and run displayVideo() on each
        for(var i = 0; i < results.length; i++) {
          displayVideo(results[i], i);
        }
      }

      function displayVideo(result, i) {
        // Create a div with a unique ID for each video, and append it to the <section>
        // The YouTube Iframe Player API will replace each one with
        // an <iframe> containing the corresponding video
        var vid = document.createElement('div');
        vidId = 'vid' + i;
        vid.id = vidId;
        section.appendChild(vid);

        // Use the YT.Player() constructor to create a new video player object,
        // Specifying the ID of the element to be replaced by it (the <div>),
        // A height and width, and an event handler to handle the custom onReady event
        var player = new YT.Player(vidId, {
          height: '360',
          width: '480',
          videoId: result.id.videoId,
          events: {
            'onReady': onPlayerReady
          }
        });

        // The onPlayerReady() handler grabs the ID of each video, and checks its duration
        // If the duration is 0, the video can't be played, so we just delete it
        function onPlayerReady(e) {
          var myId = e.target.a.id;
          var duration = e.target.getDuration();
          if(duration === 0) {
            console.log('Video ' + myId + ' cannot be played, so it was deleted.');
            section.removeChild(e.target.a);
          } else {
            var myId = e.target.a.id;
            console.log('Video ' + myId + ' ready to play.');
          }
        }
      }
