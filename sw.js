/*
Copyright (c) 2026 hyunji47. All rights reserved.

이 저장소의 소스 코드, 디자인, 문구, 이미지 및 관련 파일(이하 "소프트웨어")은
저작권자의 소유이며 저작권법과 국제 저작권 조약의 보호를 받습니다.

저작권자의 사전 서면 허락 없이 소프트웨어의 전부 또는 일부를 복제, 수정, 배포,
재게시, 판매, 2차적 저작물 작성, 또는 다른 서비스에 사용하는 행위를 금지합니다.

GitHub 이용약관에 따라 이 저장소를 GitHub 안에서 열람하거나 포크하는 것은
가능하지만, 이는 위와 같은 사용 권리를 부여하는 것이 아닙니다.

This software is provided "as is", without warranty of any kind.
All rights reserved. No permission is granted to copy, modify, distribute,
sublicense, or use this software, in whole or in part, without the prior
written permission of the copyright holder.
*/
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){c.postMessage({tab:'chat'});if('focus' in c)return c.focus()}
    return self.clients.openWindow('./');
  }));
});
