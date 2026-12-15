import { migrateTree } from "../utils.js";
const treeData = [{"publishSubfolder":"newdoc","children":[{"displayName":"topic1","url":"contents/newdoc/subfolder1/topic1"},{"displayName":"topic2","url":"contents/newdoc/subfolder2/topic2"}],"displayName":"test_move","_key":"GUID-829f9a9a-0680-4eec-8e88-c94dc173258c","isMap":true},{"publishSubfolder":"checkgithub","children":[{"displayName":"simple topic","url":"contents/checkgithub/simple-topic"}],"displayName":"map1","_key":"GUID-6224aecc-dd39-4f76-93f8-ad89d24113be","isMap":true},{"publishSubfolder":"chunking","children":[{"displayName":"chunking_topic_1","url":"contents/chunking/chunking-topic-1"}],"displayName":"chunking_map","_key":"GUID-dcf584de-8eab-4c17-8841-6ea1c523d2bc","isMap":true},{"publishSubfolder":"abc","assets":["contents/abc/image/carwash.jpg"],"children":[{"children":[{"displayName":"Changing the oil in your car","url":"contents/abc/tasks/changingtheoil"},{"displayName":"Organizing the workbench and tools","url":"contents/abc/tasks/organizing"},{"displayName":"Shovelling snow","url":"contents/abc/tasks/shovellingsnow"},{"displayName":"Spray painting","url":"contents/abc/tasks/spraypainting"},{"displayName":"Taking out the garbage","url":"contents/abc/tasks/takinggarbage"},{"displayName":"Washing the car","url":"contents/abc/tasks/washingthecar"}],"displayName":"Garage Tasks","url":"contents/abc/tasks/garagetaskoverview"},{"children":[{"displayName":"Lawnmower","url":"contents/abc/concepts/lawnmower"},{"displayName":"Oil","url":"contents/abc/concepts/oil"},{"displayName":"Paint","url":"contents/abc/concepts/paint"},{"displayName":"Shelving","url":"contents/abc/concepts/shelving"},{"displayName":"Snow shovel","url":"contents/abc/concepts/snowshovel"},{"displayName":"Tool box","url":"contents/abc/concepts/toolbox"},{"displayName":"Tools","url":"contents/abc/concepts/tools"},{"displayName":"Water hose","url":"contents/abc/concepts/waterhose"},{"displayName":"Wheel barrow","url":"contents/abc/concepts/wheelbarrow"},{"displayName":"Workbench","url":"contents/abc/concepts/workbench"},{"displayName":"Windshield washer fluid","url":"contents/abc/concepts/wwfluid"}],"displayName":"Garage Concepts","url":"contents/abc/concepts/garageconceptsoverview"}],"displayName":"Eclipse content aggregated by a map","_key":"GUID-2d7e4997-2a96-49ac-96f1-34263fa5d0e0","isMap":true},{"publishSubfolder":"chunked","children":[{"children":[{"displayName":"Product Overview","url":"contents/chunked/chunk1908988246#product-overview"},{"displayName":"Installation Guide","url":"contents/chunked/chunk1908988246#installation-guide"},{"displayName":"Configuration Guide","url":"contents/chunked/chunk1908988246#configuration-guide"}],"displayName":"Product Information","url":"contents/chunked/chunk1908988246"}],"displayName":"Product Documentation","_key":"GUID-52b3d958-3bdc-423b-8b80-cf8dbfacb60a","isMap":true},{"publishSubfolder":"multimedia","assets":["contents/multimedia/multimedia/videocontent.mp4","contents/multimedia/multimedia/testsong.mp3","contents/multimedia/multimedia/svgimage.svg","contents/multimedia/multimedia/86778225.jpg","contents/multimedia/multimedia/32aab24b732f5d7c4451f7f9-rw-1200.gif"],"children":[{"displayName":"Video content Topic","url":"contents/multimedia/media-topic"},{"displayName":"Image content testing ","url":"contents/multimedia/image-content-testing"},{"children":[{"displayName":"indirect Topic","url":"contents/multimedia/indirect-topic"}],"displayName":"Indirect References","_key":"GUID-054982be-6ce0-4147-ac9a-2040b4b01dc7","url":"","isMap":true}],"displayName":"Multimedia Report","_key":"GUID-4cd15890-bb81-4b16-8f75-ff26267b4b1f","isMap":true},{"publishSubfolder":"check","assets":["contents/check/multimedia/1933932.jpg"],"children":[{"displayName":"Real Time Counter and Calendar (RTCC)","url":"contents/check/timers/rtcc"},{"displayName":"Pulse Counter (PCNT)","url":"contents/check/timers/pcnt"},{"displayName":"Watchdog Timer (WDOG)","url":"contents/check/timers/wdog"},{"displayName":"Timer/Counter (TIMER)","url":"contents/check/timers/timer"}],"displayName":"Counters/Timers and PWM","_key":"GUID-ec651be7-88a6-4fa5-838c-1a75e442abf1","isMap":true},{"publishSubfolder":"sequence","assets":["contents/sequence/image/carwash.jpg"],"children":[{"displayName":"Changing the oil in your car","url":"contents/sequence/tasks/changingtheoil"},{"displayName":"Organizing the workbench and tools","url":"contents/sequence/tasks/organizing"},{"displayName":"Shovelling snow","url":"contents/sequence/tasks/shovellingsnow"},{"displayName":"Spray painting","url":"contents/sequence/tasks/spraypainting"},{"displayName":"Taking out the garbage","url":"contents/sequence/tasks/takinggarbage"},{"displayName":"Washing the car","url":"contents/sequence/tasks/washingthecar"},{"displayName":"Lawnmower","url":"contents/sequence/concepts/lawnmower"},{"displayName":"Oil","url":"contents/sequence/concepts/oil"},{"displayName":"Paint","url":"contents/sequence/concepts/paint"},{"displayName":"Shelving","url":"contents/sequence/concepts/shelving"},{"displayName":"Snow shovel","url":"contents/sequence/concepts/snowshovel"},{"displayName":"Tool box","url":"contents/sequence/concepts/toolbox"},{"displayName":"Tools","url":"contents/sequence/concepts/tools"},{"displayName":"Water hose","url":"contents/sequence/concepts/waterhose"},{"displayName":"Wheel barrow","url":"contents/sequence/concepts/wheelbarrow"},{"displayName":"Workbench","url":"contents/sequence/concepts/workbench"},{"displayName":"Windshield washer fluid","url":"contents/sequence/concepts/wwfluid"}],"displayName":"Eclipse content aggregated by a map","_key":"GUID-601de388-5d24-477c-928b-4f4c6f1ba84f","isMap":true},{"publishSubfolder":"newsample1","children":[],"displayName":"subject_scheme_map_1","_key":"GUID-26991c1e-cc17-4f0c-8895-79bb43a0ad99","isMap":true},{"publishSubfolder":"sample2","assets":["contents/sample2/testimage.png"],"children":[{"children":[{"displayName":"TestTopic","url":"contents/sample2/testtopic"}],"displayName":"testMap","_key":"GUID-37817618-3f44-4f1c-adaa-f8857f3a48ff","url":"","isMap":true},{"displayName":"TestTopic","url":"contents/sample2/testtopic"},{"displayName":"new_ref","url":"contents/sample2/new-ref"},{"children":[{"children":[{"displayName":"Project Gutenberg License","url":"contents/sample2/legalstuff/main-page"}],"displayName":"License Statement","url":""},{"displayName":"Title Page","url":"contents/sample2/chapters/d2e9"},{"displayName":"Contents","url":"contents/sample2/chapters/contents"},{"children":[{"displayName":"\n      Chapter 1\n      A Runaway Reef\n   ","url":"contents/sample2/chapters/d2e485"},{"displayName":"\n      Chapter 2\n      The Pros and Cons\n   ","url":"contents/sample2/chapters/d2e716"},{"displayName":"\n      Chapter 3\n      As Master Wishes\n   ","url":"contents/sample2/chapters/d2e906"}],"displayName":"FIRST PART","url":""}],"displayName":"The Project Gutenberg eBook of Twenty Thousand Leagues Under\nthe Sea, by Jules Verne","_key":"GUID-2757a009-f48e-4ba0-8201-f583cac13378","url":"","isMap":true}],"displayName":"Indirect Reference","_key":"GUID-a67c13e2-1077-4df8-a5be-a08ecc9c32f4","isMap":true},{"publishSubfolder":"sample4withchunk","children":[{"displayName":"Personal Spaceship Operations Manual","url":"contents/sample4withchunk/cover/personal-spaceship-operations-manual"},{"displayName":"Legal","url":"contents/sample4withchunk/legal/legal"},{"displayName":"Contacts","url":"contents/sample4withchunk/contacts/contacts"},{"children":[{"displayName":"History of flight","url":"contents/sample4withchunk/generaldescription/c-history-of-flight"},{"children":[{"displayName":"Spaceship requirements","url":"contents/sample4withchunk/generaldescription/r-spaceship-requirements"},{"displayName":"Launch and landing site","url":"contents/sample4withchunk/generaldescription/r-launch-and-landing-site"}],"displayName":"Overview","url":"contents/sample4withchunk/generaldescription/c-overview"},{"children":[{"children":[{"displayName":"Adjust the seat temperature","url":"contents/sample4withchunk/generaldescription/t-adjust-the-seat-temperature"},{"displayName":"Change the seat temperature display","url":"contents/sample4withchunk/generaldescription/t-change-the-seat-temperature-display"},{"displayName":"Recline the seats","url":"contents/sample4withchunk/generaldescription/t-recline-the-seats"},{"displayName":"Adjust the lighting levels","url":"contents/sample4withchunk/generaldescription/t-adjust-the-lighting-levels"},{"displayName":"Use the drink dispenser","url":"contents/sample4withchunk/generaldescription/t-use-the-drink-dispenser"}],"displayName":"Crew area","url":"contents/sample4withchunk/generaldescription/c-crew-area"},{"displayName":"Wing","url":"contents/sample4withchunk/generaldescription/c-wing"},{"displayName":"Thermal protection","url":"contents/sample4withchunk/generaldescription/c-thermal-protection"}],"displayName":"Vehicle structure","url":"contents/sample4withchunk/generaldescription/c-vehicle-structure"}],"displayName":"General description","url":"contents/sample4withchunk/generaldescription/general-description"},{"children":[{"children":[{"displayName":"Launch pad escape","url":"contents/sample4withchunk/systems/c-launch-pad-escape"},{"displayName":"Cabin escape","url":"contents/sample4withchunk/systems/c-cabin-escape"},{"displayName":"Landing escape","url":"contents/sample4withchunk/systems/c-landing-escape"}],"displayName":"Escape system","url":"contents/sample4withchunk/systems/c-escape-system"},{"children":[{"displayName":"Hygiene","url":"contents/sample4withchunk/systems/c-hygiene"},{"displayName":"Sleep","url":"contents/sample4withchunk/systems/c-sleep"}],"displayName":"Crew and passenger system","url":"contents/sample4withchunk/systems/c-crew-and-passenger-system"},{"children":[{"displayName":"Landing gear","url":"contents/sample4withchunk/systems/c-landing-system#landing-gear"},{"displayName":"Braking","url":"contents/sample4withchunk/systems/c-landing-system#braking"}],"displayName":"Landing system","url":"contents/sample4withchunk/systems/c-landing-system"}],"displayName":"Systems","url":"contents/sample4withchunk/systems/systems"},{"children":[{"displayName":"Engine limitations","url":"contents/sample4withchunk/operatinglimitations/r-engine-limitations"},{"children":[{"displayName":"Takeoff","url":"contents/sample4withchunk/operatinglimitations/r-takeoff"},{"displayName":"Entry","url":"contents/sample4withchunk/operatinglimitations/r-entry"},{"displayName":"Landing","url":"contents/sample4withchunk/operatinglimitations/r-landing"}],"displayName":"Airspeed limitations","url":"contents/sample4withchunk/operatinglimitations/r-airspeed-limitations"}],"displayName":"Operating limitations","url":"contents/sample4withchunk/operatinglimitations/operating-limitations"}],"displayName":"Personal Spaceship Operations Manual","_key":"GUID-3dce1dce-505e-4aba-b977-d4aef5a46fde","isMap":true},{"publishSubfolder":"checknew","children":[{"displayName":"checkThat","url":"contents/checknew/guid-c356fc03-bc83-4656-8021-12b0cfaa9ba7"}],"displayName":"testnew","_key":"GUID-3d679a40-840f-4bf1-b82a-7e0e872d271d","isMap":true},{"publishSubfolder":"classtest","children":[{"displayName":"Service Deployment Guide","url":"contents/classtest/class-test/codeblock-test-map"},{"displayName":"Codeblock Test","url":"contents/classtest/class-test/codeblock-test-map#codeblock-test"},{"displayName":"Class Test","url":"contents/classtest/class-test/class-test"}],"displayName":"Class Test Map","_key":"GUID-ff030aaa-b058-4211-9920-a9500d92a085","isMap":true},{"publishSubfolder":"classtest","assets":["contents/classtest/class-test/darktech-fullcolor.ai"],"children":[{"displayName":"Service Deployment Guide","url":"contents/classtest/class-test/codeblock-test-map"},{"displayName":"Codeblock Test","url":"contents/classtest/class-test/codeblock-test-map#codeblock-test"},{"displayName":"Class Test","url":"contents/classtest/class-test/class-test"}],"displayName":"Class Test Map","_key":"GUID-a806be3c-5e3e-41d1-8823-bac38938ed9f","isMap":true},{"publishSubfolder":"checkchunksubmap","children":[{"children":[{"displayName":"Laser Safety Warnings","url":"contents/checkchunksubmap/hl50e-safety"},{"displayName":"Laser Class Labels","url":"contents/checkchunksubmap/hl50e-safety#laser-class-labels"},{"displayName":"Machine Overview","url":"contents/checkchunksubmap/hl50e-machine-overview"},{"displayName":"Control Panel","url":"contents/checkchunksubmap/hl50e-machine-overview#control-panel"},{"displayName":"Technical Specifications","url":"contents/checkchunksubmap/hl50e-specifications"},{"displayName":"Power Requirements","url":"contents/checkchunksubmap/hl50e-specifications#power-requirements"}],"displayName":"HL50E Series - Introduction","url":"contents/checkchunksubmap/hl50e-series-introduction"},{"children":[{"displayName":"Lubrication Overview","url":"contents/checkchunksubmap/axis-lubrication-system-haas-axis-lubrication-oil-rd0005#lubrication-overview"},{"displayName":"Haas Axis Lubrication Oil","url":"contents/checkchunksubmap/axis-lubrication-system-haas-axis-lubrication-oil-rd0005#haas-axis-lubrication-oil"}],"displayName":"Axis Lubrication System - Haas Axis Lubrication Oil - RD0005","url":"contents/checkchunksubmap/axis-lubrication-system-haas-axis-lubrication-oil-rd0005"}],"displayName":"HL50E Series - Operator's/Service Manual","_key":"GUID-b7be5797-6bce-4af1-a503-69f0c80d9ee4","isMap":true},{"publishSubfolder":"check-chunk","children":[{"children":[{"displayName":"Machine Overview","url":"contents/check-chunk/topichead#machine-overview"},{"displayName":"Control Panel","url":"contents/check-chunk/topichead#control-panel"}],"displayName":"topichead","url":"contents/check-chunk/topichead"}],"displayName":"HL50E Machine Overview","_key":"GUID-e3bb9182-ea4e-4393-a402-c6fb2af6dfb2-en","isMap":true},{"children":[{"displayName":"Laser Safety Warnings","url":"check-prefix-new/guid-c864fe5b-7ca5-4087-90be-3402cc6ae5fb-en"},{"displayName":"Laser Class Labels","url":"check-prefix-new/guid-c864fe5b-7ca5-4087-90be-3402cc6ae5fb-en#laser-class-labels"}],"displayName":"HL50E Safety","_key":"GUID-c864fe5b-7ca5-4087-90be-3402cc6ae5fb-en","isMap":true},{"children":[{"children":[{"displayName":"Basic Child","url":"cloud-e2e/basic-map/basic-parent-topic/basic-child"}],"displayName":"Basic Parent Topic","url":"cloud-e2e/basic-map/basic-parent-topic"},{"displayName":"Blocks Topic","url":"cloud-e2e/basic-map/blocks-topic"}],"displayName":"Cloud Basic Map","_key":"GUID-8bb2e0bf-3895-44e1-9c51-c4f5152879ac","isMap":true},{"children":[{"children":[{"displayName":"Chunk Section & Special #2","url":"cloud-e2e/chunk-map/chunk-root-special-1#chunk-section--special-2"},{"displayName":"Chunk Section & Special #3","url":"cloud-e2e/chunk-map/chunk-root-special-1#chunk-section--special-3"}],"displayName":"Chunk Root & Special #1","url":"cloud-e2e/chunk-map/chunk-root-special-1"},{"displayName":"Chunk Section & Special #2","url":"cloud-e2e/chunk-map/chunk-section-special-2"}],"displayName":"Cloud Chunk Map","_key":"GUID-8fa614cd-cbc0-45e4-bcbe-fe431c5ccce3","isMap":true},{"children":[{"displayName":"Lang Topic de","url":"de/cloud-e2e/lang-map/lang-topic"}],"displayName":"Cloud Lang Map de","_key":"GUID-69d86dbf-36c0-491e-bfb4-d135ae691a79-de","isMap":true},{"assets":["cloud-e2e/m-png.png","cloud-e2e/m-jpg.jpg","cloud-e2e/m-gif.gif","cloud-e2e/m-svg.svg","cloud-e2e/m-pdf.pdf","cloud-e2e/m-csv.csv","cloud-e2e/m-mp4.mp4","cloud-e2e/m-mp3.mp3"],"children":[{"displayName":"Media Topic","url":"cloud-e2e/media-map/media-topic"}],"displayName":"Cloud Media Map","_key":"GUID-8a53f5e4-2974-4ec6-bdb0-d749dc99dafb","isMap":true},{"assets":["cloud-e2e/shared-img.png","cloud-e2e/only-b.png"],"children":[{"displayName":"Topic B","url":"cloud-e2e/map-b/topic-b"}],"displayName":"E2E Map B","_key":"GUID-634ee170-9c82-4ed7-8cbe-1d4dd7b21300","isMap":true},{"assets":["cloud-e2e/only-a.png"],"children":[{"displayName":"Topic A","url":"cloud-e2e/map-a/topic-a"}],"displayName":"E2E Map A","_key":"GUID-146fbab1-a2a8-4151-b38d-1e28cc90c363","isMap":true},{"assets":["content-prefix/docs/datasheet.pdf","content-prefix/images/safety-label.svg","content-prefix/images/machine.png"],"children":[{"children":[{"displayName":"Installation Steps","url":"content-prefix/eds-mapurl-test/getting-started/installation-steps"}],"displayName":"Getting Started","url":"content-prefix/eds-mapurl-test/getting-started"},{"children":[{"displayName":"Technical Specifications","url":"content-prefix/eds-mapurl-test/technical-specifications"},{"displayName":"Safety Precautions","url":"content-prefix/eds-mapurl-test/safety-precautions"}],"displayName":"Reference Section","url":""},{"displayName":"Custom Nav Label","url":"content-prefix/eds-mapurl-test/real-topic-title"},{"displayName":"no-title","url":"content-prefix/eds-mapurl-test/no-title"},{"displayName":" Overview","url":"content-prefix/eds-mapurl-test/overview"},{"children":[{"children":[{"displayName":"Safety Precautions","url":"content-prefix/eds-mapurl-test/safety-precautions"}],"displayName":"Cleaning the Machine","url":"content-prefix/eds-mapurl-test/maintenance-manual/cleaning-the-machine"},{"children":[{"displayName":"Lubrication Schedule","url":"content-prefix/eds-mapurl-test/maintenance-manual/lubrication-guide/lubrication-schedule"}],"displayName":"Lubrication Guide","_key":"GUID-51588908-41a2-413e-8d6f-bbcf54317735","url":"","isMap":true}],"displayName":"Maintenance Manual","_key":"GUID-d49290ee-1c1c-4435-9b13-f86d95bc59d2","url":"","isMap":true},{"displayName":"Glossary","url":"content-prefix/eds-mapurl-test/glossary"}],"displayName":"Map URL Test Guide","_key":"GUID-81c4ce54-93ad-4f55-bdb4-cf08bc619663","isMap":true},{"children":[{"children":[{"displayName":"Safety Information","url":"prefix/introduction#safety-information"},{"displayName":"Specifications","url":"prefix/introduction#specifications"}],"displayName":"Autodoor Overview","url":"prefix/introduction"},{"children":[{"displayName":"Motor Replacement","url":"prefix/door-assembly#motor-replacement"},{"displayName":"Belt Adjustment","url":"prefix/door-assembly#belt-adjustment"}],"displayName":"Door Assembly","url":"prefix/door-assembly"},{"children":[{"displayName":"Door Alarms","url":"prefix/autodoor-service-manual/troubleshooting/troubleshooting-overview/door-alarms"}],"displayName":"Troubleshooting","url":"prefix/autodoor-service-manual/troubleshooting/troubleshooting-overview"}],"displayName":"\n    Autodoor Service Manual\n  ","_key":"GUID-d6e191cc-083b-43a9-ab62-b7664a51cf6d","isMap":true}]
const mapTitle = "guides-github-repo-main"
const isDesktop = window.matchMedia("(min-width: 900px)");

function expandHeirarchy(element, root) {
  if (element === root) return;
  let parent = element.parentElement;
  parent.classList.remove("closed");
  expandHeirarchy(parent, root);
}

function expandSelection(parent) {
  let queryString = window.location.search;
  let params = new URLSearchParams(queryString);
  let id = params.get("expand");
  let element = document.getElementById(`sidenav-li-${id}`);
  if (!element) return;
  element.classList.add("selected");
  expandHeirarchy(element, parent);
  element.scrollIntoView();
}

function scrollSidenavSelectionToView() {
  const element = document.querySelector('.sidenav-list-item.selected')
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  if(!element) return
  if (element.offsetTop < sidenavContainer.scrollTop || element.offsetTop + element.offsetHeight > sidenavContainer.scrollTop + sidenavContainer.clientHeight) {
    sidenavContainer.scrollTo({
      top: Math.max(element.offsetTop - 110, 0),
      behavior: 'smooth'
    });
  }
}



function addResizeBar() {
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  const div = document.createElement("div");
  div.classList.add('sidenav-resize-bar');
  let isResizing = false
  div.addEventListener('mousedown', (evt) => {
    isResizing = true
    document.addEventListener('mousemove', function (event) {
      if (isResizing) {
        let newWidth = event.pageX - sidenavContainer.offsetLeft;
        sidenavContainer.style.width = `${newWidth}px`;
      }
    })
  })
  document.addEventListener('mouseup', function () {
    if (isResizing) {
      isResizing = false;
    }
  })
  sidenavContainer.insertAdjacentElement("afterend", div)
}

function addExpandCollapseButton() {
  const divWrapper = document.createElement("div");
  divWrapper.classList.add('title-close-wrapper')
  const titleSpan = document.createElement("span");
  titleSpan.classList.add('title-span')
  titleSpan.textContent = mapTitle
  const span = document.createElement("span");
  span.classList.add('sidenav-expand-collapse')
  span.classList.add('open')
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  span.addEventListener('click', () => {
    const isOpen = span.classList.contains('open')
    const sidenavResizer = document.getElementsByClassName("sidenav-resize-bar")[0];
    if(!isOpen) {
      sidenavContainer.classList.remove('collapse-width')
      sidenavResizer.classList.remove('force-hide')
    } else {
      sidenavContainer.classList.add('collapse-width')
      sidenavResizer.classList.add('force-hide')
    }
    span.classList.toggle("open");
  })
  divWrapper.append(titleSpan)
  divWrapper.append(span)
  sidenavContainer.prepend(divWrapper)
}

function generateId(prefix, suffix) {
  if(prefix) {
      return `${prefix}-${suffix}`
  }
  return `${suffix}`
}


window.addEventListener('aem-app-ready', () => {
  scrollSidenavSelectionToView()
})


function createTree(parent, data, prefix, level) {
  const ul = document.createElement("ul");
  ul.classList.add("tree");
  parent.appendChild(ul);
  data.forEach((item, idx) => {
    const li = document.createElement("li");
    const newPrefix = generateId(prefix, level)
    const _id = generateId(newPrefix, idx);
    li.setAttribute("id", `sidenav-li-${_id}`);
    ul.appendChild(li);
    const anchor = document.createElement("a");
    const span = document.createElement("span");
    span.classList.add("chevron-icon-span");
    anchor.textContent = item.displayName;
    anchor.setAttribute("data-li-id", _id);
    anchor.setAttribute("title", item.displayName);
    anchor.setAttribute("aria-label", item.displayName);
    const siteURL =
      window.location.protocol +
      "//" +
      window.location.hostname +
      (window.location.port ? ":" + window.location.port : "");
    if (item.url) {
      let navURL = new URL(item.url, siteURL).href;
      anchor.setAttribute("href", navURL);
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        onClick(anchor.getAttribute("data-li-id"), navURL);
      });
    }
    li.classList.add("sidenav-list-item");
    li.classList.add("closed");
    if (item.children) {
      li.classList.add("has-children");
      const wrapperSpan = document.createElement("span");
      wrapperSpan.classList.add("chevron-text-wrapper");
      wrapperSpan.appendChild(span);
      wrapperSpan.appendChild(anchor);
      li.appendChild(wrapperSpan);
      createTree(li, item.children, newPrefix, idx);
    } else {
      li.appendChild(anchor);
    }
  });
}

function onClick(id, navURL) {
  const url = new URL(navURL);
  url.searchParams.set("expand", id); // set the query parameter
  window.location.href = url.toString(); // navigate
}

// Get the treeview element and create the tree
const treeview = document.getElementsByClassName("sidenav")[0];
addExpandCollapseButton();
createTree(treeview, treeData, '', '');
migrateTree(isDesktop);
addResizeBar(treeview);
isDesktop.addEventListener("change", () => migrateTree(isDesktop));
expandSelection(treeview);

// Add click event listener to each span element
treeview.querySelectorAll("span").forEach((span) => {
  span.addEventListener("click", (event) => {
    // Toggle the "closed" class on the parent li element
    event.currentTarget.parentNode.classList.toggle("closed");
  });
});