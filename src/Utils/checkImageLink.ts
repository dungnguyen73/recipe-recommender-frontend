const checkImageLink = (link: string) =>{
    if (!link) return ""
    if (link === "character(0)"){
        link = "https://img.sndimg.com/food/image/upload/w_555,h_416,c_fit,fl_progressive,q_95/v1/img/recipes/54/12/12/GYTjm2vrT4eXIxEV7GjV_Finished-Cookies-4.jpg";
    }
    else{
        let imagesstr = link.toString();
        if(imagesstr[0] != 'c'){
            
            if(imagesstr[0] == '"'){
                link  = imagesstr.slice(1,-1)
            }
        }
        
        else{
            let imagesList = link.toString().slice(3,-2).split('", "');
            link = imagesList[0]
           
        }
        
    }
    
    return link;
}

export default checkImageLink;