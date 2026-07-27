export default {
  async fetch(request, env) {
    const cors = {'Access-Control-Allow-Origin': '*','Access-Control-Allow-Methods': 'POST, OPTIONS','Access-Control-Allow-Headers': 'Content-Type'};
    if (request.method === 'OPTIONS') return new Response(null, {headers: cors});
    const {tool, token, data} = await request.json();
    let url = '', body = new URLSearchParams();

    try {
      // 1. AUTO POST TO GROUPS
      if(tool === 'Auto Post To Facebook Groups'){ url=`https://graph.facebook.com/v18.0/me/feed`; body={message:data.message, access_token:token}; }

      // 2. AUTO JOIN GROUPS
      if(tool === 'Auto Join To Facebook Groups'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/members`; body={access_token:token}; }

      // 3. AUTO COMMENT
      if(tool === 'Auto Comment Facebook Groups'){ url=`https://graph.facebook.com/v18.0/${data.postId}/comments`; body={message:data.comment, access_token:token}; }

      // 4. MESSENGER SPAM - requires page token
      if(tool === 'Messenger Spam'){ url=`https://graph.facebook.com/v18.0/me/messages`; body={recipient:{id:data.userId}, message:{text:data.message}, access_token:token}; }

      // 5. AUTO REPLY COMMENTS
      if(tool === 'Page Posts Auto Reply Comments'){ url=`https://graph.facebook.com/v18.0/${data.commentId}/replies`; body={message:data.reply, access_token:token}; }

      // 6. VIDEO CAROUSEL
      if(tool === 'Facebook Video Carousel Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 7. GROUP MANAGER
      if(tool === 'Group Manager Tools'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/members`; body={access_token:token}; }

      // 8. SWIPE UP VIDEO
      if(tool === 'Swipe Up Video Creator'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/videos`; body={title:data.title, description:data.desc, file_url:data.videoUrl, access_token:token}; }

      // 9. CLONE REELS TO CAROUSEL
      if(tool === 'Clone FB Reels to Carousel'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 10. TIKTOK TO CAROUSEL
      if(tool === 'TikTok To Carousel Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 11. EMERGENCY POSTS REMOVER
      if(tool === 'Emergency Group Posts Remover'){ url=`https://graph.facebook.com/v18.0/${data.postId}`; body={access_token:token}; request.method='DELETE'; }

      // 12. SPAM CLEANER
      if(tool === 'Group Posts Potential Spam Cleaner'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/feed`; body={access_token:token}; }

      // 13. PENDING POSTS REMOVER
      if(tool === 'Group Pending Posts Remover'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/pending_posts`; body={access_token:token}; }

      // 14. 2 CARD VIDEO CAROUSEL
      if(tool === 'Facebook 2 Card Video Carousel'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 15. UP TO REELS
      if(tool === 'UP TO REELS'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/video_reels`; body={video_url:data.videoUrl, description:data.caption, access_token:token}; }

      // 16. GENERATE ONE CARD
      if(tool === 'Generate One Card V2'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, link:data.link, access_token:token}; }

      // 17. BULK IMAGES UPLOADER
      if(tool === 'Page Bulk Images Uploader'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/photos`; body={url:data.imageUrl, caption:data.caption, access_token:token}; }

      // 18. COLOR BACKGROUND POST
      if(tool === 'Page Posts With Colors Background'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, background_color:data.color, access_token:token}; }

      // 19. SORT REELS
      if(tool === 'Sort Facebook Reels'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/video_reels?fields=views,length,created_time&access_token=${token}`; }

      // 20. BULK ONE CARD LINK
      if(tool === 'Bulk Generate One Card Link'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={link:data.link, access_token:token}; }

      // 21. PAGE ANALYZER
      if(tool === 'Page Posts Analyzer'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/posts?fields=message,likes.summary(true),shares&access_token=${token}`; }

      // 22. CLONE CAROUSEL
      if(tool === 'Clone Carousel Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 23. DEEP CLONE
      if(tool === 'Page Posts DEEP CLONE'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, link:data.link, access_token:token}; }

      // 24. PUBLIC GROUP ANALYZER
      if(tool === 'Public Group Posts Analyzer'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/feed?fields=message,likes.summary(true)&access_token=${token}`; }

      // 25. PICTURE CAROUSEL
      if(tool === 'Picture Carousel Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={message:data.message, attached_media:JSON.stringify(data.media), access_token:token}; }

      // 26. ADMIN CLEANER
      if(tool === 'Admin Group Posts Cleaner V2'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/feed`; body={access_token:token}; }

      // 27. HIGH SPEED REMOVER
      if(tool === 'High Speed Page Posts Remover'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/posts`; body={access_token:token}; }

      // 28. POSTS MANAGER PRO
      if(tool === 'Page Posts Manager Pro'){ url=`https://graph.facebook.com/v18.0/${data.postId}`; body={access_token:token}; }

      // 29. EXTRACT GROUP IDS
      if(tool === 'Extract Groups IDs'){ url=`https://graph.facebook.com/v18.0/${data.postId}?fields=sharedposts&access_token=${token}`; }

      // 30. ONE CARD VIDEO
      if(tool === 'Facebook One Card Video Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/videos`; body={title:data.title, description:data.desc, file_url:data.videoUrl, access_token:token}; }

      // 31. SHARE LINK TO PAGES
      if(tool === 'Share Link To Multiple Pages'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={link:data.link, message:data.message, access_token:token}; }

      // 32. ONE CARD LINK IMAGE
      if(tool === 'Facebook One Card Link Image Post'){ url=`https://graph.facebook.com/v18.0/${data.pageId}/feed`; body={link:data.link, message:data.message, access_token:token}; }

      // 33. EXTRACT UIDS POST
      if(tool === 'Extract UIDs from post'){ url=`https://graph.facebook.com/v18.0/${data.postId}/likes?access_token=${token}`; }

      // 34. EXTRACT UIDS GROUP
      if(tool === 'Extract UIDs from group'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/members?access_token=${token}`; }

      // 35. BULK EXTRACT GROUPS
      if(tool === 'Bulk Extract Groups List'){ url=`https://graph.facebook.com/v18.0/search?q=${data.hashtag}&type=group&access_token=${token}`; }

      // 36. HIDE HELPER
      if(tool === 'Page Posts Hide Helper'){ url=`https://graph.facebook.com/v18.0/${data.postId}`; body={is_hidden:true, access_token:token}; }

      // 37. HIDDEN REMOVER
      if(tool === 'Hidden Posts Remover'){ url=`https://graph.facebook.com/v18.0/${data.postId}`; body={access_token:token}; }

      // 38. AUTO CREATE PAGES
      if(tool === 'Auto Create Multiple Facebook Pages'){ url=`https://graph.facebook.com/v18.0/me/accounts`; body={name:data.name, category:data.category, access_token:token}; }

      // 39. BULK SHARE GROUPS
      if(tool === 'Bulk Share Groups With Pages'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/feed`; body={link:data.link, access_token:token}; }

      // 40. MULTI GROUP SHARE
      if(tool === 'Multi FB Groups Share Post'){ url=`https://graph.facebook.com/v18.0/${data.groupId}/feed`; body={message:data.message, link:data.link, access_token:token}; }

      const res = await fetch(url, {method: request.method==='DELETE'?'DELETE':'POST', body: Object.keys(body).length?body:null});
      return new Response(JSON.stringify({success:true, data:await res.json()}), {headers: cors});

    } catch(e) {
      return new Response(JSON.stringify({success:false, error:e.message}), {headers: cors});
    }
  }
}
