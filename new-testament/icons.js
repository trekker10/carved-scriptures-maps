// What kind of story each one is, and the small carved mark it wears on the map and in the list.
const KINDS={
 birth:['Birth and childhood','<path d="M12 2.200l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.8z"/>'],
 teach:['Teaching and following','<path fill-rule="evenodd" d="M1.800 12c2.300-4.300 5.600-6.300 9-6.300 3 0 5.300 1.700 7 4l4.400-3.500v11.600L17.800 14.300c-1.700 2.300-4 4-7 4-3.400 0-6.700-2-9-6.300zM7.600 8.900a1.500 1.500 0 1 0 .01 0z"/>'],
 miracle:['Miracles','<path d="M9.500 4.500l2.100 6.400 6.400 2.100-6.400 2.100-2.100 6.400-2.100-6.400L1 13l6.400-2.100zM18.300 1.500l1.100 3.100 3.100 1.100-3.100 1.100-1.100 3.100-1.100-3.100-3.100-1.100 3.100-1.100z"/>'],
 parable:['Parables','<path d="M11 6.200C8.800 4.500 5.500 4 1.800 4.200v14.300c3.700-.2 7 .3 9.200 2zM13 6.200c2.200-1.700 5.500-2.200 9.200-2v14.300c-3.700-.2-7 .3-9.200 2z"/>'],
 week:['The final week','<path d="M9.900 2h4.200v5.300h5.400v4.100h-5.400V22H9.900V11.400H4.500V7.300h5.400z"/>'],
 risen:['The risen Lord','<path d="M5.500 16a6.500 6.500 0 0 1 13 0zM1.500 17.800h21v2.700h-21zM10.800 2.500h2.400v4.300h-2.400zM3.300 6.900l1.700-1.700 2.900 2.900-1.700 1.700zM19 5.200l1.700 1.700-2.900 2.900-1.700-1.700z"/>'],
 church:['The early Church','<path fill-rule="evenodd" d="M12 .8l2.700 8.400v2.200l6.800 4V22H14v-4.300a2 2 0 0 0-4 0V22H2.500v-6.600l6.800-4V9.200z"/>']};
const KIND_OF={};
for(const[k,ids]of Object.entries({birth:'annunciation birth wise-men twelve',teach:'baptism temptation woman-at-the-well fishermen sermon testimony transfiguration children',miracle:'cana bethesda storm jairus five-thousand walking-on-water born-blind lazarus lame-man',parable:'sower samaritan lost virgins',week:'triumphal-entry temple-cleansing last-supper prayer gethsemane denial pilate crucifixion burial',risen:'empty-tomb emmaus thomas feed-my-sheep five-hundred ascension third-nephi little-ones patmos grove',church:'pentecost stephen saul basket cornelius timothy philippi armour'}))for(const i of ids.split(' '))KIND_OF[i]=k;
const mark=k=>k?`<svg viewBox="0 0 24 24" aria-hidden="true">${KINDS[k][1]}</svg>`:'';
