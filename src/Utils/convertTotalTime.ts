const convertTotalTime = (isoTime : string) =>  {
    if (!isoTime || !/^PT(\d+H)?(\d+M)?$/.test(isoTime)) {
      return 'Invalid format';
    }
  
    const match = isoTime.match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/);
    const hours = match && match[1] ? parseInt(match[1]) : 0;
    const minutes = match && match[2] ? parseInt(match[2]) : 0;
  

    let comprehensiveFormat = '';
    if (hours > 0) {
      comprehensiveFormat += `${hours} hour${hours > 1 ? 's' : ''}`;
    }
    if (minutes > 0) {
      if (comprehensiveFormat) {
        comprehensiveFormat += ' ';
      }
      comprehensiveFormat += `${minutes} min${minutes > 1 ? 's' : ''}`;
    }
  
    return comprehensiveFormat;
  }


export default convertTotalTime;