//import fs from 'fs';
//import path from 'path';
//import matter from 'gray-matter';
//import { remark } from 'remark';
//import html from 'remark-html';
import got from 'got';

//const postsDirectory = path.join(process.cwd(), 'posts');
const dataURL = "https://dev-human-readable-name.pantheonsite.io/wp-json/wp/v2/note";

// or getSortedList
export async function getSortedPostsDatanote() {
  // get filepath to json file
  // const filePath = path.join(dataDir, 'persons.json');

  // load json file contents
  // const jsonString = fs.readFileSync(filePath, 'utf8');
  let jsonString;
  // console.log("running");
  try {
    // next line uses got synchronously to retrive via https our json data from wp site
    jsonString = await got(dataURL);
   // console.log(jsonString.body);
  } catch(error) {
    //jsonString.body = [];
    console.log(error);
  }
  
  // convert string from file into json array object
  // const jsonObj = JSON.parse(jsonString);
  const jsonObj = JSON.parse(jsonString.body);
  //console.log(jsonObj);
  // sort json array by name property
  jsonObj.sort(function (a, b) {
      return a.acf.full_name.localeCompare(b.acf.full_name);
  });

  // use map() on array to extract just id + name properties into new array of obj values
  return jsonObj.map(item => {
    return {
      id: item.id.toString(),
      title: item.title.rendered,
      date: item.date
    }
  });
}

// or getAllIds
export async function getAllPostIdsnote() {
 // get filepath to json file
  // const filePath = path.join(dataDir, 'persons.json');
   // console.log("test");

  // load json file contents
  // const jsonString = fs.readFileSync(filePath, 'utf8');
  let jsonString;
  try {
    // next line uses got synchronously to retrive via https our json data from wp site
    jsonString = await got(dataURL);
    //console.log(jsonString.body);
  } catch(error) {
    jsonString.body = [];
    console.log(error);
  }

  // convert string from file into json array object
  // const jsonObj = JSON.parse(jsonString);
  const jsonObj = JSON.parse(jsonString.body);
  //console.log("test");
  //console.log(jsonObj);
  // use map() on array to extract just id properties into new array of obj values
  return jsonObj.map(item => {
    return {
      params: {
        id: item.id.toString()
      }
    }
  });
  // above code returns an array with nested obj values that looks like this:
  // [
  //   {
  //     params: {
  //       id: 3
  //     }
  //   },
  //   {
  //     params: {
  //       id: 2
  //     }
  //   }
  // ]
}

// or getData
export async function getPostDatanote(idRequested) {
  // get filepath to json file
  // const filePath = path.join(dataDir, 'persons.json');

  // load json file contents
  // const jsonString = fs.readFileSync(filePath, 'utf8');
  let jsonString;
  try {
    // next line uses got synchronously to retrive via https our json data from wp site
    jsonString = await got(dataURL);
    //console.log(jsonString.body);
  } catch(error) {
    jsonString.body = [];
    console.log(error);
  }

  // convert string from file into json array object
  // const jsonObj = JSON.parse(jsonString);
  const jsonObj = JSON.parse(jsonString.body);

  // find object value in array that has matching id
  const objMatch = jsonObj.filter(obj => {
    return obj.id.toString() === idRequested;
  });

  // extract object value in filtered array if any
  let objReturned;
  
  if (objMatch.length > 0) {
    objReturned = objMatch[0];
    // console.log("objReturned");
    console.log(objReturned);
  } else {
    objReturned = {};
  }
  // console.log(objReturned);

  // return object value found
  return objReturned;
}