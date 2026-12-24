import {useEffect} from 'react';

export function usePageVisibilityMotion(){
 useEffect(()=>{
  const update=()=>{document.documentElement.dataset.pageVisibility=document.hidden?'hidden':'visible';};
  document.addEventListener('visibilitychange',update);update();
  return ()=>{document.removeEventListener('visibilitychange',update);delete document.documentElement.dataset.pageVisibility;};
 },[]);
}
