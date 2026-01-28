(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"},
		{src:"library/images/storage_atlas_22.png", id:"storage_atlas_22"},
		{src:"library/images/storage_atlas_23.png", id:"storage_atlas_23"},
		{src:"library/images/storage_atlas_24.png", id:"storage_atlas_24"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,969,1169]]},
		{name:"storage_atlas_2", frames: [[0,0,823,1258]]},
		{name:"storage_atlas_3", frames: [[0,0,805,1278]]},
		{name:"storage_atlas_4", frames: [[0,0,746,1146]]},
		{name:"storage_atlas_5", frames: [[0,0,732,1005]]},
		{name:"storage_atlas_6", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_7", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_8", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_9", frames: [[0,0,535,853],[537,0,650,620]]},
		{name:"storage_atlas_10", frames: [[381,0,379,1000],[0,0,379,1000]]},
		{name:"storage_atlas_11", frames: [[0,0,600,600],[0,602,527,664],[602,0,650,550]]},
		{name:"storage_atlas_12", frames: [[0,866,1200,200],[403,0,350,864],[0,0,401,864]]},
		{name:"storage_atlas_13", frames: [[912,472,302,678],[608,472,302,678],[304,395,302,678],[0,472,302,678],[611,0,484,470],[0,0,609,393]]},
		{name:"storage_atlas_14", frames: [[0,0,302,678],[304,0,302,678],[0,680,389,519],[608,0,326,623],[608,625,615,318]]},
		{name:"storage_atlas_15", frames: [[0,855,500,360],[0,382,384,471],[502,0,552,334],[502,336,305,570],[809,336,305,570],[0,0,500,380]]},
		{name:"storage_atlas_16", frames: [[710,0,500,300],[445,402,420,370],[308,0,400,400],[867,684,380,380],[867,302,380,380],[0,0,306,554],[0,556,443,382],[0,940,545,308]]},
		{name:"storage_atlas_17", frames: [[0,334,278,471],[417,0,290,471],[764,815,380,340],[382,815,380,340],[0,815,380,340],[709,0,380,340],[662,473,380,340],[280,473,380,340],[0,0,415,332]]},
		{name:"storage_atlas_18", frames: [[365,0,316,340],[470,378,380,260],[0,0,363,346],[852,378,354,273],[0,348,468,218],[627,653,350,266],[275,640,350,266],[275,908,350,266],[627,921,350,266],[683,0,278,376],[0,568,273,358],[963,0,309,293],[979,653,309,293],[979,948,309,293]]},
		{name:"storage_atlas_19", frames: [[312,586,334,263],[312,851,308,217],[922,511,244,270],[868,935,244,270],[622,935,244,270],[0,885,310,291],[648,272,246,349],[943,0,289,262],[648,623,272,310],[311,0,310,291],[311,293,310,291],[0,0,309,293],[0,295,309,293],[0,590,309,293],[623,0,318,270],[896,272,322,237]]},
		{name:"storage_atlas_20", frames: [[223,1060,248,224],[485,842,200,300],[246,488,200,300],[0,544,244,270],[0,272,244,270],[0,0,244,270],[0,816,221,297],[223,816,260,242],[687,1053,236,218],[925,1050,236,218],[687,833,236,218],[979,830,236,218],[996,332,236,218],[508,0,333,164],[508,166,333,164],[661,332,333,164],[843,0,333,164],[843,166,333,164],[661,498,333,164],[246,0,260,242],[246,244,260,242],[979,664,317,164],[661,664,316,167],[485,488,174,352]]},
		{name:"storage_atlas_21", frames: [[0,804,253,172],[0,658,316,144],[0,512,316,144],[0,366,316,144],[0,220,316,144],[790,0,316,144],[0,0,236,218],[0,978,240,180],[318,183,240,180],[318,365,240,180],[318,547,240,180],[560,180,240,180],[560,362,240,180],[560,544,240,180],[802,146,240,180],[802,328,240,180],[802,510,240,180],[318,729,240,180],[560,726,240,180],[802,692,240,180],[802,874,240,180],[560,908,240,180],[802,1056,240,180],[1044,146,240,180],[1044,328,240,180],[1044,510,240,180],[1044,692,240,180],[1044,874,240,180],[1044,1056,240,180],[255,911,240,180],[516,0,272,178],[238,0,276,181]]},
		{name:"storage_atlas_22", frames: [[329,704,190,190],[1148,0,131,261],[130,1005,190,190],[291,322,158,246],[0,621,135,302],[145,322,144,282],[680,0,232,162],[733,710,180,180],[1081,528,180,180],[899,528,180,180],[717,528,180,180],[1007,346,180,180],[825,346,180,180],[643,346,180,180],[899,164,180,180],[717,164,180,180],[692,1066,180,180],[329,896,220,160],[137,813,190,190],[322,1058,186,188],[521,704,194,178],[406,0,272,154],[451,320,190,190],[137,621,190,190],[451,512,190,190],[551,884,180,180],[510,1066,180,180],[134,0,270,159],[134,161,266,159],[0,329,143,290],[915,710,180,180],[1097,710,180,180],[874,892,180,180],[1056,892,180,180],[874,1074,180,180],[1056,1074,180,180],[0,0,132,327],[0,925,128,314],[914,0,232,162],[406,156,232,162]]},
		{name:"storage_atlas_23", frames: [[0,0,180,180],[600,1110,122,182],[302,173,240,127],[600,948,160,160],[912,786,160,160],[949,322,160,160],[912,624,160,160],[438,924,160,160],[276,924,160,160],[750,786,160,160],[588,762,160,160],[426,762,160,160],[750,624,160,160],[588,600,160,160],[753,74,250,104],[319,302,274,107],[0,182,300,107],[762,1041,280,80],[762,948,261,91],[1074,833,158,108],[1074,723,158,108],[92,997,90,300],[0,997,90,300],[184,881,90,300],[334,600,90,300],[857,322,90,300],[92,695,90,300],[0,695,90,300],[242,579,90,300],[966,1214,220,80],[712,240,340,80],[1044,1070,150,142],[182,0,187,171],[949,484,187,132],[131,302,186,159],[1005,74,160,160],[426,600,160,160],[1044,948,180,120],[595,240,115,242],[0,291,129,231],[1138,407,137,129],[1074,618,175,103],[724,1123,240,78],[724,1203,240,78],[615,484,240,114],[131,463,240,114],[373,484,240,114],[0,579,240,114],[1167,0,108,200],[753,0,371,72],[712,322,124,153],[458,1086,140,170],[1111,236,138,169],[371,0,380,80],[544,82,186,156],[276,1086,180,140]]},
		{name:"storage_atlas_24", frames: [[0,751,98,55],[1162,736,98,55],[470,232,122,30],[0,232,120,120],[732,213,120,120],[610,149,120,120],[610,110,12,12],[248,726,42,112],[964,756,42,112],[0,644,80,31],[0,454,117,86],[331,696,101,74],[226,450,119,85],[0,684,127,65],[1000,135,61,132],[470,360,77,146],[1212,559,78,75],[1105,687,55,110],[386,232,82,162],[621,696,100,68],[1121,122,120,120],[794,729,220,25],[519,771,90,50],[621,766,90,50],[488,110,120,120],[366,110,120,120],[244,110,120,120],[122,110,120,120],[369,772,48,48],[1212,433,80,124],[0,110,120,120],[783,508,180,60],[601,508,180,60],[965,495,180,60],[783,446,180,60],[601,446,180,60],[978,433,180,60],[922,612,220,30],[1050,797,40,40],[1029,687,74,108],[160,0,158,108],[0,0,158,108],[480,0,158,108],[320,0,158,108],[174,419,50,221],[122,419,50,221],[386,396,50,221],[549,360,50,221],[1243,0,50,221],[794,756,168,29],[1260,333,40,55],[871,787,40,43],[624,110,10,11],[723,696,69,94],[519,696,100,73],[996,269,57,60],[0,542,99,100],[920,91,23,38],[1263,223,31,31],[1085,557,50,50],[129,726,40,147],[1160,433,50,210],[1069,0,50,297],[946,0,121,133],[171,726,75,77],[434,696,83,90],[328,537,54,85],[267,232,117,116],[461,788,40,40],[419,788,40,40],[878,91,40,40],[1260,390,40,40],[913,787,40,40],[1008,797,40,40],[1246,793,40,40],[1204,793,40,40],[1162,793,40,40],[713,792,40,40],[756,91,120,120],[122,232,143,96],[756,0,188,89],[1121,0,120,120],[856,346,120,98],[734,346,120,98],[612,335,120,98],[1138,333,120,98],[264,350,120,98],[0,354,120,98],[347,450,36,61],[612,271,100,59],[1121,244,140,87],[854,257,140,87],[470,271,140,87],[122,330,140,87],[996,333,140,87],[640,0,114,147],[878,135,120,120],[438,508,100,100],[292,772,75,48],[1164,645,100,89],[794,787,75,48],[601,570,240,40],[843,570,240,40],[438,612,240,40],[680,612,240,40],[101,642,240,40],[922,645,240,40],[343,654,240,40],[585,654,240,40],[129,684,200,40],[827,687,200,40],[226,537,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.back1_22_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.back1_23_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bag01 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bag02 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banka1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banka2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.big_bang_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.body1 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.body4 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.body5 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.body6 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.bokal1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.bokal2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.bokal3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.bot01 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bot02 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bot03 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bot04 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bot05 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.box1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.box2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.box3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.boy2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.boy_body_b_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.boy_body_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.boy_hand_b_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.boy_hand_t_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.boy_head1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.boy_head2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.boy_head3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.boy_head4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.boy_head5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.boy_head6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.boy_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.boy_kist1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.boy_kist3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.boy_leg1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.boy_leg2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.boy_leg3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.candy_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.chair_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.check_10_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.check_11_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.check_1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.check_2_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.check_3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.check_4_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.check_5_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.check_6_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.check_7_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.check_8_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.check_9_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.comics1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.comics1_text_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.comics2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.comics2_text_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.comics3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.comics3_text_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.dress1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.dress2 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.dress3 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.dress4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.dress5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyebr1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.eyes1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.eyes2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.eyes3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.eyes4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.eyes5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.flipping_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.flipping_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.glasses01 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.glasses02 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hb1_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hb2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hb3_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hb4_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hb5_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hb6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.head2 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.head3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.head4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.head5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.head6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.head_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hf1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hf2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hf3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hf4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hf5_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hf6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.horns1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.jewels1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.jewels1cl_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.lips1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.lips2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.lips3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.lips4_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.lips5_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.lips6_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new10_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new11_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new12_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new5_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_2_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_4_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_5_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_6_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_7_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.little_heart_8_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.lovemeter1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.lovemeter2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.nav_3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.new_girl2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_body_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_bottom_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_hand_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_hand_top_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_head1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_head2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_head3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_head4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_kist1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_leg_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.new_girl_leg_top_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.omg_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.oops_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.polka2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.pp1_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.pp2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.rouge_1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.rouge_2 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.rouge_3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.rouge_4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.rouge_5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.rouge_6 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new5_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new6_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new7_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.salt1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.salt2_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.salt3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.scarf1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.shadow = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new10_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new11_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new4_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new7_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.shadows1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.shadows2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.shadows3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.shadows4_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.shadows5_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.shadows6_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.shoes01_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.shoes01cl_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.shoes02_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.shoes02cl_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.shoes03_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.shoes03cl_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.shoes04_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.shoes04cl_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.shoes05_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.shoes05cl_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.skin_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.skin_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.skin_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.skin_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.skin_5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.skin_6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.socks1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.socks1cl_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.socks2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.socks3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.socks3cl_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.socks4 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.socks5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.spider1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.spider2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.spider3_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.table_rest_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.tail1 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.title_cartoon_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.title_de_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.title_es_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.title_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.title_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.top01 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.top02 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.top03 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.top04 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.top05 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.wing_title_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.wings1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.wings2 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-190,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,80);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wings_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.wings1();
	this.instance.setTransform(59.4,28.3);

	this.instance_1 = new lib.wings2();
	this.instance_1.setTransform(49.8,-10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(59.4,28.3,545,308);
p.frameBounds = [rect, new cjs.Rectangle(49.8,-10,615,318), null];


(lib.wings_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.wings2();
	this.instance.setTransform(120.4,-62,0.391,0.391,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AzhLVIAA2oMAnDAAAIAAWog");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-72.5,250,145);
p.frameBounds = [rect];


(lib.wings_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.wings1();
	this.instance.setTransform(-113.6,-64.2,0.417,0.417);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AzhLUIAA2oMAnDAAAIAAWog");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-72.5,250,145);
p.frameBounds = [rect];


(lib.wing_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wing_title_img();
	this.instance.setTransform(-14,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-14,-110,180,140);
p.frameBounds = [rect];


(lib.wardrobe_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_3_img();
	this.instance.setTransform(-3.2,-167.4,0.951,0.951);

	this.instance_1 = new lib.wardrobe_3_img();
	this.instance_1.setTransform(-162.2,-167.4,0.951,0.951);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.2,-167.4,324.5,334.9);
p.frameBounds = [rect];


(lib.wardrobe_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_2_img();
	this.instance.setTransform(-250,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-190,500,380);
p.frameBounds = [rect];


(lib.wardrobe_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_1_img();
	this.instance.setTransform(-325,-310);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325,-310,650,620);
p.frameBounds = [rect];


(lib.unfortunate_couple_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.new_girl2_img();
	this.instance.setTransform(15.1,-174.8,0.462,0.462,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.boy2_img();
	this.instance_1.setTransform(-28.4,-230.8,0.462,0.462);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.4,-230.8,293,461.6);
p.frameBounds = [rect];


(lib.tops = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Egi/AlqMgDchJvMBLQgBkMABnBLTgAGsjoQALAGAAAFIgEALIgDAJIg2AaQgOAHgOAQIglAlQgkAkAAAFQAAACADAFIAPAFQAHADALAAQAUAAAZgRQAOgKAWgTQASgPAMgDQAogLAsgNIA8APQA6APAeAAQAYAAAHgCQANgEAagNQgBgbgEgfQgFgtgMggQhFgUhEgQIgagSIgugiIgbgQQgRgLgJgHQgbgXgVgIQiuAWgRACQgTABgLAFQgLAFgVAOQgVAOgjAcQg2AtAAAIIACAHQABAJAGAEQAEAEADAAQAIABALAAQAYAAAYgVQAdgaAQgNIADgCQAGgCALgBIALgDIgYAKQgGADgFAHIgPATQhZBeABAGQAAAGACADIAKALQAGACATAAQAaAAAcgXIA9g1IAjgbIBdgUIhjAyQgbAOgGAGIgxA3QgaAdAAAKQAAAJABACQADAEANAHQAHACAJAAQAZAAAagbIAwgyQAJgHAhgMIBpgmIAPgFIAJAEgAsDqZIiDCJQgdAfgZAIIhfC8IAMADQAhAHANAAQAgABAzgXQA1gXArgkIAAAAQAbAIAqAIQAbAFAJAIQALAJAWALQAbANAUAAQAMAAAKgHQAKgFAHgMIgdgVQgkgcgZgPQgigPgigJIgdgJQgFgHAAgHQAAgNAKgLIAIgFQAOgCAdAAIAnADIAPABIAVACQAgANA4AkQA6AlARAAQAKAAAJgGQANgJgBgQQgfgagYgRQgvgigrgZIhMgQIAEgBQAZgBAQAAIAhAAQALABAcASIAsAeQAuAbAZAAQAKAAAPgIIADgBIAEgDIADgDIADgHQAFgJAAgEQAAgEgygiIgegTQg4glgWgPQAIADAHABIATAJQAJAFATAKQALAHARAGQAUAIAMABIAFAAIADABQAFAAAEgCQAIgFAHgKQALgNgBgMIithRg");
	var mask_graphics_2 = new cjs.Graphics().p("EgjFAlqMgDRhGJIC9AAIAAjqMBIIgBgMABoBLTgAGnjoQAKAGAAAFIgDALIgEAJIg1AaQgOAHgOAQIgmAlQgkAkAAAFQAAACAEAFIAPAFQAHADAKAAQAVAAAZgRQAOgKAVgTQATgPAMgDQAogLAsgNIA7APQA6APAeAAQAYAAAIgCQANgEAZgNQAAgbgEgfQgFgtgMggQhFgUhEgQIgagSIgvgiIgagQQgSgLgIgHQgbgXgWgIQitAWgRACQgTABgLAFQgMAFgUAOQgVAOgjAcQg2AtAAAIIABAHQABAJAHAEQADAEAEAAQAHABAMAAQAYAAAXgVQAdgaARgNIADgCQAGgCAKgBIAMgDIgYAKQgGADgFAHIgPATQhZBeAAAGQAAAGADADIAKALQAGACASAAQAbAAAcgXIA8g1IAkgbIBdgUIhkAyQgaAOgGAGIgyA3QgZAdAAAKQAAAJABACQACAEANAHQAIACAJAAQAZAAAagbIAwgyQAIgHAigMIBpgmIAPgFIAJAEgAsIqZIiDCJQgeAfgYAIIhgC8IANADQAhAHANAAQAfABAzgXQA2gXArgkIAAAAQAbAIApAIQAcAFAJAIQALAJAWALQAbANAUAAQAMAAAKgHQAKgFAHgMIgdgVQgkgcgZgPQgigPgjgJIgcgJQgFgHAAgHQAAgNAKgLIAHgFQAPgCAcAAIAnADIAPABIAWACQAfANA5AkQA6AlARAAQAKAAAJgGQANgJgBgQQgfgagYgRQgvgigrgZIhMgQIAEgBQAYgBAQAAIAiAAQALABAcASIAsAeQAuAbAYAAQALAAAPgIIACgBIAFgDIACgDIAEgHQAFgJAAgEQAAgEgzgiIgdgTQg4glgWgPQAHADAIABIASAJQAKAFASAKQAMAHARAGQATAIANABIAFAAIADABQAEAAAFgCQAHgFAIgKQALgNgBgMIiuhRg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:158.8,y:183.1}).wait(1).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_graphics_2,x:159.3,y:183.1}).wait(3).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy 2
	this.instance = new lib.top01();

	this.instance_1 = new lib.top02();
	this.instance_1.setTransform(1.9,14.6);

	this.instance_2 = new lib.top03();
	this.instance_2.setTransform(67.9,-11.1);

	this.instance_3 = new lib.top04();
	this.instance_3.setTransform(1,8.5);

	this.instance_4 = new lib.top05();
	this.instance_4.setTransform(2.8,6);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,318,270);
p.frameBounds = [rect, new cjs.Rectangle(1.9,14.6,317,164), new cjs.Rectangle(67.9,-11.1,186,156), new cjs.Rectangle(1,8.5,322,237), new cjs.Rectangle(2.8,6,316,167), null];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.tail_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tail1();
	this.instance.setTransform(-207.5,-166);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-207.5,-166,415,332);
p.frameBounds = [rect, null];


(lib.tail_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.tail1();
	this.instance.setTransform(19.9,-102.4,0.393,0.393,62.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBQaMAAAggzIODAAMAAAAgzg");
	this.shape.setTransform(1,-5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.6,-110,191.2,212.5);
p.frameBounds = [rect];


(lib.table_rest = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.table_rest_img();
	this.instance.setTransform(-221.5,-191);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-221.5,-191,443,382);
p.frameBounds = [rect];


(lib.spider3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spider3_img();
	this.instance.setTransform(-37.5,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-24,75,48);
p.frameBounds = [rect];


(lib.spider2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spider2_img();
	this.instance.setTransform(-50,-44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-44.5,100,89);
p.frameBounds = [rect];


(lib.spider1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spider1_img();
	this.instance.setTransform(-37.5,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-24,75,48);
p.frameBounds = [rect];


(lib.socks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 copy
	this.instance = new lib.socks1_img();
	this.instance.setTransform(3,5);

	this.instance_1 = new lib.socks2_img();
	this.instance_1.setTransform(-25.5,-173.4);

	this.instance_2 = new lib.socks3_img();
	this.instance_2.setTransform(7.1,23.2);

	this.instance_3 = new lib.socks4();
	this.instance_3.setTransform(-24.9,-188.8);

	this.instance_4 = new lib.socks5();
	this.instance_4.setTransform(-25.2,-188.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3,5,278,376);
p.frameBounds = [rect, new cjs.Rectangle(-25.5,-173.4,306,554), new cjs.Rectangle(7.1,23.2,273,358), new cjs.Rectangle(-24.9,-188.8,305,570), new cjs.Rectangle(-25.2,-188.6,305,570), null];


(lib.shoes_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes05cl_img();
	this.instance.setTransform(-38.1,-46.6,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOH0IAAvmIMdAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.shoes_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes04cl_img();
	this.instance.setTransform(-38.7,-46.9,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOHzIAAvmIMdAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.shoes_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes03cl_img();
	this.instance.setTransform(-39.5,-80.1,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnMfIAA4+INPAAIAAY+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.5,-80.1,85,160.2);
p.frameBounds = [rect];


(lib.shoes_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes02cl_img();
	this.instance.setTransform(-31.5,-40.6,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldHBIAAuCIK7AAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-45,70,90);
p.frameBounds = [rect];


(lib.shoes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes01cl_img();
	this.instance.setTransform(-34.2,-42.2,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOH0IAAvnIMdAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.shoes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 copy
	this.instance = new lib.shoes01_img();
	this.instance.setTransform(4.2,-0.2);

	this.instance_1 = new lib.shoes02_img();
	this.instance_1.setTransform(5.8,4.9);

	this.instance_2 = new lib.shoes03_img();
	this.instance_2.setTransform(5,-140.6);

	this.instance_3 = new lib.shoes04_img();
	this.instance_3.setTransform(4.1,-21.1);

	this.instance_4 = new lib.shoes05_img();
	this.instance_4.setTransform(2.1,-19.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4.2,-0.2,270,159);
p.frameBounds = [rect, new cjs.Rectangle(5.8,4.9,266,159), new cjs.Rectangle(5,-140.6,272,310), new cjs.Rectangle(4.1,-21.1,272,178), new cjs.Rectangle(2.1,-19.1,276,181)];


(lib.shadows_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new10_img();
	this.instance.setTransform(-56.9,-35.3,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.shadows_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new4_img();
	this.instance.setTransform(-56.9,-35.3,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.shadows_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new11_img();
	this.instance.setTransform(-56.9,-35.3,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.shadows_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new3_img();
	this.instance.setTransform(-56.9,-35.3,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.shadows_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new7_img();
	this.instance.setTransform(-56.9,-35.3,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.shadows = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.shadows1_img();
	this.instance.setTransform(-11.4,-15.5,0.72,0.72);

	this.instance_1 = new lib.shadows2_img();
	this.instance_1.setTransform(-11.4,-15.5,0.72,0.72);

	this.instance_2 = new lib.shadows3_img();
	this.instance_2.setTransform(-11.4,-15.5,0.72,0.72);

	this.instance_3 = new lib.shadows4_img();
	this.instance_3.setTransform(-11.4,-15.5,0.72,0.72);

	this.instance_4 = new lib.shadows5_img();
	this.instance_4.setTransform(-11.4,-15.5,0.72,0.72);

	this.instance_5 = new lib.shadows6_img();
	this.instance_5.setTransform(-11.4,-15.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-11.4,-15.5,239.8,118.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFgQiTiSAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCSQiTCUjOAAQjNAAiTiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.scarf_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scarf1();
	this.instance.setTransform(-144.5,-131);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-144.5,-131,289,262);
p.frameBounds = [rect, null];


(lib.scarf_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scarf1();
	this.instance.setTransform(-63.5,-57.6,0.439,0.439);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIJYIAAyvIURAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-60,130,120);
p.frameBounds = [rect];


(lib.salt3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.salt3_img();
	this.instance.setTransform(-50,-29.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-29.5,100,59);
p.frameBounds = [rect];


(lib.salt2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.salt2_img();
	this.instance.setTransform(-54,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54,-100,108,200);
p.frameBounds = [rect];


(lib.salt1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.salt1_img();
	this.instance.setTransform(-18,-30.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-30.5,36,61);
p.frameBounds = [rect];


(lib.rouge = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rouge_1();
	this.instance.setTransform(-2.8,-12.8);

	this.instance_1 = new lib.rouge_2();
	this.instance_1.setTransform(-2.8,-12.8);

	this.instance_2 = new lib.rouge_3();
	this.instance_2.setTransform(-2.8,-48.6);

	this.instance_3 = new lib.rouge_4();
	this.instance_3.setTransform(-2.8,-48.6);

	this.instance_4 = new lib.rouge_5();
	this.instance_4.setTransform(-2.8,-48.6);

	this.instance_5 = new lib.rouge_6();
	this.instance_5.setTransform(-2.8,-48.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.8,-12.8,240,78);
p.frameBounds = [rect, rect, rect=new cjs.Rectangle(-2.8,-48.6,240,114), rect, rect, rect, null];


(lib.pp22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pp2_img();
	this.instance.setTransform(-94,-44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-44.5,188,89);
p.frameBounds = [rect];


(lib.pp1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pp1_img();
	this.instance.setTransform(-87.5,-51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.5,-51.5,175,103);
p.frameBounds = [rect];


(lib.polka2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.polka2_img();
	this.instance.setTransform(-71.5,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-48,143,96);
p.frameBounds = [rect];


(lib.oops = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.oops_img();
	this.instance.setTransform(-58.5,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-58,117,116);
p.frameBounds = [rect];


(lib.omg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.omg_img();
	this.instance.setTransform(-68.5,-64.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-64.5,137,129);
p.frameBounds = [rect];


(lib.object_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkkmAAmdQAAmcEkklQElkmGdAAQGeAAElEmQEkElAAGcQAAGdkkEmQklElmeAAQmdAAklklg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEIkIFzAAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AwkQkQm2m3gBptQABpsG2m3QG4m4JsAAQJtAAG3G4QG4G3AAJsQAAJtm4G3Qm3G4ptAAQpsAAm4m4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.object_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtPNRQlflgAAnxQAAnvFflgQFflfHwgBQHxABFfFfQFfFgAAHvQAAHxlfFgQlfFfnxAAQnwAAlflfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-120,240,240);
p.frameBounds = [rect];


(lib.object_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A+XeYQslsmgBxyQABxxMlsmQMmslRxgBQRyABMmMlQMlMmABRxQgBRyslMmQsmMlxyABQxxgBsmslg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-275,550,550);
p.frameBounds = [rect];


(lib.object_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnGnQiwivAAj4QAAj3CwiwQCwiwD3AAQD4AACwCwQCwCwAAD3QAAD4iwCvQiwCxj4AAQj3AAiwixg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap6J8QkJkHAAl1QAAl0EJkHQEHkIFzAAQF0AAEIEIQEHEHAAF0QAAF1kHEHQkIEIl0AAQlzAAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.new_girl_leg_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_leg_top_img();
	this.instance.setTransform(-64.5,-115.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-115.5,129,231);
p.frameBounds = [rect];


(lib.new_girl_leg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_leg_img();
	this.instance.setTransform(-57.5,-121);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-121,115,242);
p.frameBounds = [rect];


(lib.new_girl_kist1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_kist1_img();
	this.instance.setTransform(-27,-42.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27,-42.5,54,85);
p.frameBounds = [rect];


(lib.new_girl_head4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_head4_img();
	this.instance.setTransform(-175,-133);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-133,350,266);
p.frameBounds = [rect];


(lib.new_girl_head3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_head3_img();
	this.instance.setTransform(-175,-133);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-133,350,266);
p.frameBounds = [rect];


(lib.new_girl_head2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_head2_img();
	this.instance.setTransform(-175,-133);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-133,350,266);
p.frameBounds = [rect];


(lib.new_girl_head1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_head1_img();
	this.instance.setTransform(-175,-133);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-133,350,266);
p.frameBounds = [rect];


(lib.new_girl_hand_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_hand_top_img();
	this.instance.setTransform(-41.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.5,-45,83,90);
p.frameBounds = [rect];


(lib.new_girl_hand = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_hand_img();
	this.instance.setTransform(-37.5,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-38.5,75,77);
p.frameBounds = [rect];


(lib.new_girl_bottom = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_bottom_img();
	this.instance.setTransform(-136,-77);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-136,-77,272,154);
p.frameBounds = [rect];


(lib.new_girl_body = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.new_girl_body_img();
	this.instance.setTransform(-60.5,-66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.5,-66.5,121,133);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.lovemeter1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter1_img();
	this.instance.setTransform(-234,-109);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect];


(lib.lovemeter_arrow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter2_img();
	this.instance.setTransform(-84,-14.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84,-14.5,168,29);
p.frameBounds = [rect];


(lib.lips_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new5_img();
	this.instance.setTransform(-17.7,-78.3,0.709,0.709);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqOEIAA8GIJVAAIAAcGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-90,60,180);
p.frameBounds = [rect];


(lib.lips_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new12_img();
	this.instance.setTransform(-17.7,-78.3,0.709,0.709);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqOEIAA8GIJVAAIAAcGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-90,60,180);
p.frameBounds = [rect];


(lib.lips_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new10_img();
	this.instance.setTransform(-17.7,-78.3,0.709,0.709);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqOEIAA8GIJVAAIAAcGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-90,60,180);
p.frameBounds = [rect];


(lib.lips_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new1_img();
	this.instance.setTransform(-17.7,-78.3,0.709,0.709);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqOEIAA8GIJVAAIAAcGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-90,60,180);
p.frameBounds = [rect];


(lib.lips_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new11_img();
	this.instance.setTransform(-17.7,-78.3,0.709,0.709);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqOEIAA8GIJVAAIAAcGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-90,60,180);
p.frameBounds = [rect];


(lib.lips = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.lips1_img();
	this.instance.setTransform(0.1,0.1,0.36,0.36);

	this.instance_1 = new lib.lips2_img();
	this.instance_1.setTransform(0.1,0.1,0.36,0.36);

	this.instance_2 = new lib.lips3_img();
	this.instance_2.setTransform(0.1,0.1,0.36,0.36);

	this.instance_3 = new lib.lips4_img();
	this.instance_3.setTransform(0.1,0.1,0.36,0.36);

	this.instance_4 = new lib.lips5_img();
	this.instance_4.setTransform(0.1,0.1,0.36,0.36);

	this.instance_5 = new lib.lips6_img();
	this.instance_5.setTransform(0.1,0.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,0.1,56.9,38.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.jewels_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jewels1_img();
	this.instance.setTransform(-130.5,-45.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.5,-45.5,261,91);
p.frameBounds = [rect, null];


(lib.jewelry_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jewels1cl_img();
	this.instance.setTransform(-30,-43.8,0.811,0.811);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOJYIAAyvIMdAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-60,80,120);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.horns_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.horns1();
	this.instance.setTransform(-150,-53.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-53.5,300,107);
p.frameBounds = [rect, null];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.hf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hf1_img();
	this.instance.setTransform(-0.2,0.5,0.72,0.72);

	this.instance_1 = new lib.hf2_img();
	this.instance_1.setTransform(-27.2,-27.2,0.72,0.72);

	this.instance_2 = new lib.hf3_img();
	this.instance_2.setTransform(-58.7,5.8,0.72,0.72);

	this.instance_3 = new lib.hf4_img();
	this.instance_3.setTransform(5.6,53.2,0.72,0.72);

	this.instance_4 = new lib.hf5_img();
	this.instance_4.setTransform(-102.3,-42.7,0.72,0.72);

	this.instance_5 = new lib.hf6_img();
	this.instance_5.setTransform(-109,-26,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.2,0.5,261.3,249.1);
p.frameBounds = [rect, new cjs.Rectangle(-27.2,-27.2,302.4,266.4), new cjs.Rectangle(-58.7,5.8,397.5,240.5), new cjs.Rectangle(5.6,53.2,254.9,196.6), new cjs.Rectangle(-102.3,-42.7,438.5,283), new cjs.Rectangle(-109,-26,468,396)];


(lib.heads_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.head_img();
	this.instance.setTransform(0,0,1.131,1.131);

	this.instance_1 = new lib.head2();
	this.instance_1.setTransform(0,0,1.131,1.131);

	this.instance_2 = new lib.head3();
	this.instance_2.setTransform(0,0,1.131,1.131);

	this.instance_3 = new lib.head4();
	this.instance_3.setTransform(0,0,1.131,1.131);

	this.instance_4 = new lib.head5();
	this.instance_4.setTransform(0,0,1.131,1.131);

	this.instance_5 = new lib.head6();
	this.instance_5.setTransform(0,0,1.131,1.131);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,266.8,246.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.headdress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.horns1();
	this.instance.setTransform(-58,-20.6,0.387,0.387);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7GQIAAsfIV3AAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-40,140,80);
p.frameBounds = [rect];


(lib.hb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hb1_img();
	this.instance.setTransform(4,2,0.72,0.72);

	this.instance_1 = new lib.hb2_img();
	this.instance_1.setTransform(28.9,48.5,0.72,0.72);

	this.instance_2 = new lib.hb3_img();
	this.instance_2.setTransform(-70.2,99.6,0.72,0.72);

	this.instance_3 = new lib.hb4_img();
	this.instance_3.setTransform(10,35.7,0.72,0.72);

	this.instance_4 = new lib.hb5_img();
	this.instance_4.setTransform(44.6,114.7,0.72,0.72);

	this.instance_5 = new lib.hb6_img();
	this.instance_5.setTransform(102.9,129.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,2,592.6,905.8);
p.frameBounds = [rect, new cjs.Rectangle(28.9,48.5,537.1,825.1), new cjs.Rectangle(-70.2,99.6,697.7,841.7), new cjs.Rectangle(10,35.7,579.6,920.2), new cjs.Rectangle(44.6,114.7,527.1,723.6), new cjs.Rectangle(102.9,129.5,385.2,614.2)];


(lib.glasses_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses02();
	this.instance.setTransform(21.8,-56,0.409,0.409,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqKJIAA0RIJVAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-65,60,130);
p.frameBounds = [rect];


(lib.glasses_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses01();
	this.instance.setTransform(23.4,-57,0.456,0.456,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqKJIAA0SIJVAAIAAUSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-65,60,130);
p.frameBounds = [rect];


(lib.glasses = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.glasses01();
	this.instance.setTransform(0.1,0);

	this.instance_1 = new lib.glasses02();
	this.instance_1.setTransform(-10.8,-8.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,0,250,104);
p.frameBounds = [rect, new cjs.Rectangle(-10.8,-8.8,274,107), null];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eyes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyes1_img();
	this.instance.setTransform(-54.8,-15.9,0.72,0.72);

	this.instance_1 = new lib.eyes2_img();
	this.instance_1.setTransform(-54.8,-15.9,0.72,0.72);

	this.instance_2 = new lib.eyes3_img();
	this.instance_2.setTransform(-54.8,-15.9,0.72,0.72);

	this.instance_3 = new lib.eyes4_img();
	this.instance_3.setTransform(-54.8,-15.9,0.72,0.72);

	this.instance_4 = new lib.eyes5_img();
	this.instance_4.setTransform(-54.8,-15.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(63));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.8,-15.9,227.5,103.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.eyebr1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyebr1_img();
	this.instance.setTransform(0.2,0.4,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.2,0.4,158.4,18);
p.frameBounds = [rect];


(lib.dress_m = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EguBg7/IBfAAIAAiEMBJ2gBjMAWQB9pMhnHABkgAgy9kQAKAGAAAEIgDALIgEAKIg1AZQgOAIgOAQIgmAkQgkAkAAAFQAAACAEAFIAPAGQAHACAKAAQAVAAAZgRQAOgJAVgUQATgPAMgDQAogKAqgOIA7APQA6AQAeAAQAYgBAIgCQANgDAZgNQAAgbgEggQgFgsgMggQhFgVhEgPIgagSIgvgiIgYgRQgSgKgIgIQgbgWgWgIQitAWgRABQgTABgLAGQgMAEgUAOQgVAOgjAdQg2AsAAAJIABAGQABAKAHAEQADADAEAAQAHABAMAAQAYAAAXgVQAdgZARgNIADgCQAGgCAKgCIAMgCIgYAJQgGAEgFAGIgPATQhZBeAAAGQAAAGADADIAKAMQAGACASAAQAbAAAcgYIA8g1IAkgbIBdgUIhkAzQgaAOgGAGIgyA2QgZAeAAAJQAAAKABACQACADANAIQAIABAJABQAZgBAagaIAwgzQAIgGAigNIBpgmIAPgFIAJAFgEgTjgkVIiDCIQgeAggYAHIhgC8IANAEQAhAHANAAQAfAAAzgXQA2gXArgkIAAAAQAbAJApAHQAcAGAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigQgjgIIgcgJQgFgIAAgHQAAgMAKgLIAHgGQAPgCAcABIAnACIAPABIAWADQAfAMA5AkQA6AmARgBQAKAAAJgGQANgJgBgPQgfgagYgRQgvgjgrgZIhMgPIAEgBQAYgCAQAAIAiAAQALABAcASIAsAfQAuAbAYAAQALAAAPgIIACgBIAFgDIACgEIAEgHQAFgIAAgEQAAgFgzghIgdgTQg4glgWgPQAHADAIAAIASAJQAKAFASALQAMAGARAGQATAIANABIAFAAIADABQAEAAAFgCQAHgFAIgJQALgNgBgMIiuhRg");
	mask.setTransform(206.8,349.2);

	// Layer 1 copy 2
	this.instance = new lib.dress5();
	this.instance.setTransform(1.9,-11);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.9,-11,316,340);
p.frameBounds = [rect];


(lib.dress = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Eg44AxYMAQthgFIBlAAIAAhIMBJ3gBiMAVoBivgAxzNCICeJEQBIDZAJBIQACARAAAiQACAfAFAiQAGAgAEBMQAIA+AkAwIG/gqIAuhXIgniIQhJldgHmoIAAgHIAAgFIAFoQIARktQhigziXh0QiWh1hNh7QgFAlgNAdQgTArgTADQgEgQgIhFQgHhBgMgtIAAACQAAAGAHAaQAGAZAAARQAAApgKA1IgDAAIgTg5QgPgugIgJQAeCVAAAnQAAA2gGASQgDALgOAJIgWhQIgThHQAJAtAAAiQAABnghApIgdhbIADBTQAEBSAAAnQAABCgPAvQgIAYgHASIgDAAQg3iXgIgOQAPAmAKA+QALBAAAAtIgFAnQgFAiAAAIIgFAAQgJgNgbg1IgGgOQAeDFBKD2gAAekkQh5Bfg8AqQhaBBhUBeQhaBmgDA0IAAABIAEAIQFRK0F+JtIAgAyIDqFqIHHi8Ig6hLIhVjUIhTkOIhBk6IgHgSQgDAFgDABIgCgDIAAgZIAFgmQgOg2gLg+QgVhogCgqIgCAFIgmBQIgCgCQgdiIgLg+IAAABQgHA4gNALIgVgxQgTgugPg1QgKgkgOhcIgIg9Igmg0Qgmg1gRgyIAAA+IgDAAQgngkgehRQgchNABhBIgVBIQgOAyADALIgCgBIAAgBQgegsAAhoQAAgWACgRIADgQIgeBRQgZBIgFAFIgOgmQgNgmAAgxQAAgXAEgiIAFgmIgWBQQgSBBAAAHQgbgCAAhRQAAgRABgQIg/AxgAFIvWQALAGAAAFIgEALIgDAJIg2AaQgOAHgOAQIglAlQgkAjAAAFQAAADADAFIAPAFQAHACALAAQAUAAAZgRQAOgJAWgTQASgQAMgDQAogKAsgOIA8APQA6AQAeAAQAYAAAHgDQANgDAagNQgBgbgEggQgFgsgMggQhFgVhEgPIgagSIgugiIgbgRQgRgKgJgHQgbgXgVgIQiuAWgRABQgTABgLAGQgLAFgVAOQgVAOghAcQg2AsAAAJIACAGQABAKAGAEQAEADADAAQAIACALAAQAYAAAWgWQAdgZAQgNIADgCQAGgCALgCIALgCIgYAKQgGADgFAHIgPASQhXBeABAHQAAAFACAEIAKALQAGACATAAQAYAAAcgXIA9g1IAjgcIBdgUIhjAzQgbAOgGAGIgxA3QgaAdAAAKQAAAJABACQADADANAIQAHACAJAAQAZAAAagbIAwgyQAJgHAhgNIBpgmIAPgFIAJAFgAtn2HIiDCIQgdAggZAIIhfC8IAMADQAhAHANAAQAgAAAzgWQA1gXArgkIAAAAQAbAIAqAIQAbAFAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigPgigJIgdgJQgFgHAAgIQAAgMAKgLIAIgGQAOgBAdAAIAnACIAPACIAVACQAgANA4AkQA6AlARAAQAKAAAJgHQANgIgBgQQgfgagYgRQgvgigrgaIhMgPIAEgBQAZgCAQAAIAhAAQALABAcATIAsAeQAuAbAZAAQAKAAAPgIIADgBIAEgDIADgDIADgHQAFgJAAgEQAAgFgyghIgegTQg4glgWgPQAIADAHABIATAJQAJAEATALQALAGARAHQAUAHAMACIAFAAIADABQAFAAAEgDQAIgEAHgKQALgNgBgMIithRg");
	var mask_graphics_1 = new cjs.Graphics().p("Egt/g8oIBxAAIAAhcMBJigBiMAWQB9pMhnHABkgAgy9kQAKAGAAAEIgDALIgEAKIg1AZQgOAIgOAQIgmAkQgkAkAAAFQAAACAEAFIAPAGQAHACAKAAQAVAAAZgRQAOgJAVgUQATgPAMgDQAogKAqgOIA7APQA6AQAeAAQAYgBAIgCQANgDAZgNQAAgbgEggQgFgsgMggQhFgVhEgPIgagSIgvgiIgYgRQgSgKgIgIQgbgWgWgIQitAWgRABQgTABgLAGQgMAEgUAOQgVAOgjAdQg2AsAAAJIABAGQABAKAHAEQADADAEAAQAHABAMAAQAYAAAXgVQAdgZARgNIADgCQAGgCAKgCIAMgCIgYAJQgGAEgFAGIgPATQhZBeAAAGQAAAGADADIAKAMQAGACASAAQAbAAAcgYIA8g1IAkgbIBdgUIhkAzQgaAOgGAGIgyA2QgZAeAAAJQAAAKABACQACADANAIQAIABAJABQAZgBAagaIAwgzQAIgGAigNIBpgmIAPgFIAJAFgEgTjgkVIiDCIQgeAggYAHIhgC8IANAEQAhAHANAAQAfAAAzgXQA2gXArgkIAAAAQAbAJApAHQAcAGAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigQgjgIIgcgJQgFgIAAgHQAAgMAKgLIAHgGQAPgCAcABIAnACIAPABIAWADQAfAMA5AkQA6AmARgBQAKAAAJgGQANgJgBgPQgfgagYgRQgvgjgrgZIhMgPIAEgBQAYgCAQAAIAiAAQALABAcASIAsAfQAuAbAYAAQALAAAPgIIACgBIAFgDIACgEIAEgHQAFgIAAgEQAAgFgzghIgdgTQg4glgWgPQAHADAIAAIASAJQAKAFASALQAMAGARAGQATAIANABIAFAAIADABQAEAAAFgCQAHgFAIgJQALgNgBgMIiuhRg");
	var mask_graphics_2 = new cjs.Graphics().p("Egq/Am7It5AAMAQ0hgtIBUAAIAAggMBKBgBiMAVoBivIl/AAIAPTOMgggAA7IgMktMgiiAAfIgMEbI68AkgEgMDAoVQAKCDAABEQAAA3gICCQgHCDAAA7IAKBrIAFAzIKajaQgUgjghggQhdhch8grIgLidIALkJQADh2BBj1QBGkLAJi0QAJi0iIjyIABAAIgniIQgojDgVjaQgQisgDi8IAAgHIAAgFIAEmGIgigCQjlgRhAgHIgVAAQAlFQgaGwIgiD6Ig1E3IABAVIABAGQACASAFASIABACIAgEcIAyIYIAUF3IgIAAIAIBagEAPlAk1IgWhUQhAj9hIjZIgGgWQhGjJhWjOQgihSglhTQiwm3hhkqQhfkggGgZQgiiOgXh6QhQANhfALIjBATIAvBSIAoBLQCuFBBwC3QCNDnAQAfIDqFqIABAAIBmCSQAeFRBGDVQBIDbCRDUIAGAHIAAAAgAKkirIgBACIgBACIAEAGIgBgKIAAgDIgBADgAFI5zQALAGAAAFIgEALIgDAJIg2AaQgOAHgOAQIglAlQgkAjAAAFQAAADADAFIAPAFQAHACALAAQAUAAAZgRQAOgJAWgTQASgQAMgDQAogKAsgOIA8APQA6AQAeAAQAYAAAHgDQAJgCAQgHIgVg9QgQg1gCglQg1gPg1gMIgagSIgugiIgbgRQgRgKgJgHQgbgXgVgIQiuAWgRABQgTABgLAGQgLAFgVAOQgVAOghAcQg2AsAAAJIACAGQABAKAGAEQAEADADAAQAIACALAAQAYAAAWgWQAdgZAQgNIADgCQAGgCALgCIALgCIgYAKQgGADgFAHIgPASQhXBeABAHQAAAFACAEIAKALQAGACATAAQAYAAAcgXIA9g1IAjgcIBdgUIhjAzQgbAOgGAGIgxA3QgaAdAAAKQAAAJABACQADADANAIQAHACAJAAQAZAAAagbIAwgyQAJgHAhgNIBpgmIAPgFIAJAFgEgNnggkIiDCIQgLAMgKAJIgnBBQgtBHgbAlIgRAiIAMADQAhAHANAAQAgAAAzgWQA1gXArgkIAAAAQAbAIAqAIQAbAFAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigPgigJIgdgJQgFgHAAgIQAAgMAKgLIAIgGQAOgBAdAAIAnACIAPACIAVACQAgANA4AkQA6AlARAAQAKAAAJgHQANgIgBgQQgfgagYgRQgvgigrgaIhMgPIAEgBQAZgCAQAAIAhAAQALABAcATIAsAeQAuAbAZAAQAKAAAPgIIADgBIAEgDIADgDIADgHQAFgJAAgEQAAgFgyghIgegTQg4glgWgPQAIADAHABIATAJQAJAEATALQALAGARAHQAUAHAMACIAFAAIADABQAFAAAEgDQAIgEAHgKQALgNgBgMIithRg");
	var mask_graphics_3 = new cjs.Graphics().p("Egt/g8yIBnAAIAAhSMBJsgBiMAWQB9pMhnHABkgAgy9kQAKAGAAAEIgDALIgEAKIg1AZQgOAIgOAQIgmAkQgkAkAAAFQAAACAEAFIAPAGQAHACAKAAQAVAAAZgRQAOgJAVgUQATgPAMgDQAogKAqgOIA7APQA6AQAeAAQAYgBAIgCQANgDAZgNQAAgbgEggQgFgsgMggQhFgVhEgPIgagSIgvgiIgYgRQgSgKgIgIQgbgWgWgIQitAWgRABQgTABgLAGQgMAEgUAOQgVAOgjAdQg2AsAAAJIABAGQABAKAHAEQADADAEAAQAHABAMAAQAYAAAXgVQAdgZARgNIADgCQAGgCAKgCIAMgCIgYAJQgGAEgFAGIgPATQhZBeAAAGQAAAGADADIAKAMQAGACASAAQAbAAAcgYIA8g1IAkgbIBdgUIhkAzQgaAOgGAGIgyA2QgZAeAAAJQAAAKABACQACADANAIQAIABAJABQAZgBAagaIAwgzQAIgGAigNIBpgmIAPgFIAJAFgEgTjgkVIiDCIQgeAggYAHIhgC8IANAEQAhAHANAAQAfAAAzgXQA2gXArgkIAAAAQAbAJApAHQAcAGAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigQgjgIIgcgJQgFgIAAgHQAAgMAKgLIAHgGQAPgCAcABIAnACIAPABIAWADQAfAMA5AkQA6AmARgBQAKAAAJgGQANgJgBgPQgfgagYgRQgvgjgrgZIhMgPIAEgBQAYgCAQAAIAiAAQALABAcASIAsAfQAuAbAYAAQALAAAPgIIACgBIAFgDIACgEIAEgHQAFgIAAgEQAAgFgzghIgdgTQg4glgWgPQAHADAIAAIASAJQAKAFASALQAMAGARAGQATAIANABIAFAAIADABQAEAAAFgCQAHgFAIgJQALgNgBgMIiuhRg");
	var mask_graphics_4 = new cjs.Graphics().p("EguBg7/IBfAAIAAiEMBJ2gBjMAWQB9pMhnHABkgAgy9kQAKAGAAAEIgDALIgEAKIg1AZQgOAIgOAQIgmAkQgkAkAAAFQAAACAEAFIAPAGQAHACAKAAQAVAAAZgRQAOgJAVgUQATgPAMgDQAogKAqgOIA7APQA6AQAeAAQAYgBAIgCQANgDAZgNQAAgbgEggQgFgsgMggQhFgVhEgPIgagSIgvgiIgYgRQgSgKgIgIQgbgWgWgIQitAWgRABQgTABgLAGQgMAEgUAOQgVAOgjAdQg2AsAAAJIABAGQABAKAHAEQADADAEAAQAHABAMAAQAYAAAXgVQAdgZARgNIADgCQAGgCAKgCIAMgCIgYAJQgGAEgFAGIgPATQhZBeAAAGQAAAGADADIAKAMQAGACASAAQAbAAAcgYIA8g1IAkgbIBdgUIhkAzQgaAOgGAGIgyA2QgZAeAAAJQAAAKABACQACADANAIQAIABAJABQAZgBAagaIAwgzQAIgGAigNIBpgmIAPgFIAJAFgEgTjgkVIiDCIQgeAggYAHIhgC8IANAEQAhAHANAAQAfAAAzgXQA2gXArgkIAAAAQAbAJApAHQAcAGAJAIQALAJAWALQAbAMAUAAQAMAAAKgGQAKgGAHgLIgdgWQgkgbgZgPQgigQgjgIIgcgJQgFgIAAgHQAAgMAKgLIAHgGQAPgCAcABIAnACIAPABIAWADQAfAMA5AkQA6AmARgBQAKAAAJgGQANgJgBgPQgfgagYgRQgvgjgrgZIhMgPIAEgBQAYgCAQAAIAiAAQALABAcASIAsAfQAuAbAYAAQALAAAPgIIACgBIAFgDIACgEIAEgHQAFgIAAgEQAAgFgzghIgdgTQg4glgWgPQAHADAIAAIASAJQAKAFASALQAMAGARAGQATAIANABIAFAAIADABQAEAAAFgCQAHgFAIgJQALgNgBgMIiuhRg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:168.8,y:258.1}).wait(1).to({graphics:mask_graphics_1,x:206.8,y:349.2}).wait(1).to({graphics:mask_graphics_2,x:168.8,y:325}).wait(1).to({graphics:mask_graphics_3,x:206.8,y:349.2}).wait(1).to({graphics:mask_graphics_4,x:206.8,y:349.2}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy 2
	this.instance = new lib.dress1();
	this.instance.setTransform(-108.2,7);

	this.instance_1 = new lib.dress2();
	this.instance_1.setTransform(1.7,10.3);

	this.instance_2 = new lib.dress3();
	this.instance_2.setTransform(-85.9,12.9);

	this.instance_3 = new lib.dress4();
	this.instance_3.setTransform(16.3,9.2);

	this.instance_4 = new lib.dress5();
	this.instance_4.setTransform(1.9,-11);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108.2,7,484,470);
p.frameBounds = [rect, new cjs.Rectangle(1.7,10.3,326,623), new cjs.Rectangle(-85.9,12.9,527,664), new cjs.Rectangle(16.3,9.2,246,349), new cjs.Rectangle(1.9,-11,316,340), null];


(lib.comics3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.comics3_img();
	this.instance.setTransform(-145,-235.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145,-235.5,290,471);
p.frameBounds = [rect];


(lib.comics2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.comics2_img();
	this.instance.setTransform(-192,-235.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-192,-235.5,384,471);
p.frameBounds = [rect];


(lib.comics1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.comics1_img();
	this.instance.setTransform(-139,-235.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-139,-235.5,278,471);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.chair = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.chair_img();
	this.instance.setTransform(-110.5,-148.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110.5,-148.5,221,297);
p.frameBounds = [rect];


(lib.candy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.candy_img();
	this.instance.setTransform(-50,-34);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-34,100,68);
p.frameBounds = [rect];


(lib.boy_leg3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_leg3_img();
	this.instance.setTransform(-72,-141);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72,-141,144,282);
p.frameBounds = [rect];


(lib.boy_leg2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_leg2_img();
	this.instance.setTransform(-67.5,-151);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-151,135,302);
p.frameBounds = [rect];


(lib.boy_leg1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_leg1_img();
	this.instance.setTransform(-41,-81);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41,-81,82,162);
p.frameBounds = [rect];


(lib.boy_kist3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_kist3_img();
	this.instance.setTransform(-27.5,-55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.5,-55,55,110);
p.frameBounds = [rect];


(lib.boy_kist1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_kist1_img();
	this.instance.setTransform(65.1,-4.9,1.007,1.007,0,39.7,-140.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.7,-55.1,108.8,108.4);
p.frameBounds = [rect];


(lib.boy_head6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head6_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_head5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head5_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_head4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head4_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_head3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head3_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_head2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head2_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_head1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_head1_img();
	this.instance.setTransform(-122,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122,-135,244,270);
p.frameBounds = [rect];


(lib.boy_hand_t = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_hand_t_img();
	this.instance.setTransform(-38.5,-73);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38.5,-73,77,146);
p.frameBounds = [rect];


(lib.boy_hand_b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_hand_b_img();
	this.instance.setTransform(-30.5,-66);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.5,-66,61,132);
p.frameBounds = [rect];


(lib.boy_body_b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_body_b_img();
	this.instance.setTransform(-63.5,-32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-32.5,127,65);
p.frameBounds = [rect];


(lib.boy_body = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.boy_body_img();
	this.instance.setTransform(-79,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79,-123,158,246);
p.frameBounds = [rect];


(lib.box3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.box3_img();
	this.instance.setTransform(-59.5,-42.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.5,-42.5,119,85);
p.frameBounds = [rect];


(lib.box2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.box2_img();
	this.instance.setTransform(-50.5,-37);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-37,101,74);
p.frameBounds = [rect];


(lib.box1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.box1_img();
	this.instance.setTransform(-58.5,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-43,117,86);
p.frameBounds = [rect];


(lib.bots = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EghoA5kMgE4hy1ID2AAIAAiMMBEMAAAMAE/B27gEAFlgktQALAHAAAEIgEALIgEAKIg1AZQgOAHgOARIglAkQgkAkAAAFQAAACAEAFIAOAGQAHACALAAQAVAAAYgRQAOgKAWgTQATgPAMgDQAogKArgOQAPADAtAMQA6APAeAAQAYAAAIgCQAMgEAagMQAAgbgEggQgGgtgMgfQhFgVhEgQIgagSIgughIgagRQgSgLgJgHQgbgWgWgJQisAXgSABQgTABgLAFQgLAFgVAOQgVAOgjAdQg0AsAAAIIABAHQACAJAHAFQADADAEAAQAHABALAAQAWAAAYgVQAdgaAQgMIADgCQAGgDALgBIAMgCIgZAJQgFADgFAHIgQATQhWBeAAAGQAAAGACADIAKALQAFACASAAQAbAAAbgXIA9g1IAjgbIBdgUIhjAzQgbANgGAHIgxA2QgaAdAAAKQAAAKABABQADAEANAIQAHABAJAAQAZAAAagbIAwgyQAJgHAhgMIBpgmIAPgFIAJAEgEgNJgrdIiECIQgdAfgZAIIhfC8IANADQAhAIANAAQAfAAAzgXQA1gXArgkIABAAQAaAIAqAIQAcAFAJAIQAKAKAWAKQAbANAUAAQAMAAALgGQAKgGAGgLIgcgWQglgcgYgPQgjgPgigJIgdgIQgFgHAAgIQAAgNAKgKIAIgGQAOgCAdAAIAnADIAOABIAWACQAgANA4AkQA6AlARAAQAKAAAKgGQAMgJgBgQQgfgZgYgSQgvgigrgZIhLgQIADAAQAZgCAQAAIAhAAQALABAcASIAsAeQAuAcAZAAQALAAAOgIIADgCIAEgCIACgEIAFgHQAEgJAAgDQAAgFgyghIgegTQg4glgVgQQAHAEAHAAIATAJQAKAFASALQALAGARAGQAUAIAMABIAFAAIAEABQAEAAAEgCQAIgEAIgLQAKgNAAgLIiuhRg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:157.6,y:259.2}).wait(5).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 3 copy
	this.instance = new lib.bot01();
	this.instance.setTransform(0.3,2.2);

	this.instance_1 = new lib.bot02();
	this.instance_1.setTransform(3.1,9);

	this.instance_2 = new lib.bot03();
	this.instance_2.setTransform(-39.9,0);

	this.instance_3 = new lib.bot04();
	this.instance_3.setTransform(-46.1,11.1);

	this.instance_4 = new lib.bot05();
	this.instance_4.setTransform(-21.9,-6.9);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,2.2,253,172);
p.frameBounds = [rect, new cjs.Rectangle(3.1,9,240,127), new cjs.Rectangle(-39.9,0,334,263), new cjs.Rectangle(-46.1,11.1,389,519), new cjs.Rectangle(-21.9,-6.9,308,217), null];


(lib.bokal22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bokal2_img();
	this.instance.setTransform(21,-56,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-56,42,112);
p.frameBounds = [rect];


(lib.bokal3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bokal3_img();
	this.instance.setTransform(-40,15.5,1,1,0,180,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-15.5,80,31.1);
p.frameBounds = [rect];


(lib.bokal2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bokal2_img();
	this.instance.setTransform(-21,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-56,42,112);
p.frameBounds = [rect];


(lib.bokal1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bokal1_img();
	this.instance.setTransform(-21,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-56,42,112);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,es:4,pt:5,tr:6,ja:7});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-155,-135);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-155,-136);

	this.instance_2 = new lib.title_de_img();
	this.instance_2.setTransform(-155,-139);

	this.instance_3 = new lib.title_fr_img();
	this.instance_3.setTransform(-155,-137);

	this.instance_4 = new lib.title_es_img();
	this.instance_4.setTransform(-155,-138);

	this.instance_5 = new lib.title_tr_img();
	this.instance_5.setTransform(-155,-137);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-135,309,293);
p.frameBounds = [rect, new cjs.Rectangle(-155,-136,309,293), new cjs.Rectangle(-155,-139,309,293), new cjs.Rectangle(-155,-137,309,293), new cjs.Rectangle(-155,-138,309,293), new cjs.Rectangle(-155,-135,309,293), new cjs.Rectangle(-155,-137,309,293), new cjs.Rectangle(-155,-135,309,293)];


(lib.body_title_cartoon_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1});

	// graph
	this.instance = new lib.title_cartoon_3_en_img();
	this.instance.setTransform(-130,-121);

	this.instance_1 = new lib.title_cartoon_3_ru_img();
	this.instance_1.setTransform(-130,-121);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-121,260,242);
p.frameBounds = [rect, rect];


(lib.body_title_cartoon_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1});

	// graph
	this.instance = new lib.title_cartoon_2_en_img();
	this.instance.setTransform(-155,-146);

	this.instance_1 = new lib.title_cartoon_2_ru_img();
	this.instance_1.setTransform(-155,-146);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-146,310,291);
p.frameBounds = [rect, rect];


(lib.body_title_cartoon_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1});

	// graph
	this.instance = new lib.title_cartoon_1_en_img();
	this.instance.setTransform(-116,-81);

	this.instance_1 = new lib.title_cartoon_1_ru_img();
	this.instance_1.setTransform(-116,-81);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116,-81,232,162);
p.frameBounds = [rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.body_nav_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_3_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.body_nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.bodies_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.body1();
	this.instance.setTransform(39,77);

	this.instance_1 = new lib.body2();
	this.instance_1.setTransform(39,77);

	this.instance_2 = new lib.body3_img();
	this.instance_2.setTransform(39,77);

	this.instance_3 = new lib.body4();
	this.instance_3.setTransform(39,77);

	this.instance_4 = new lib.body5();
	this.instance_4.setTransform(39,77);

	this.instance_5 = new lib.body6();
	this.instance_5.setTransform(39,77);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(39,77,302,678);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.blush_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new6_img();
	this.instance.setTransform(-52.5,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.blush_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new7_img();
	this.instance.setTransform(-52.5,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.blush_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new5_img();
	this.instance.setTransform(-52.6,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.blush_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new2_img();
	this.instance.setTransform(-52.5,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.blush_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new3_img();
	this.instance.setTransform(-52.5,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.blush_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new1_img();
	this.instance.setTransform(-52.6,-42.9,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-250,-180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-180,500,360);
p.frameBounds = [rect];


(lib.banka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka2_img();
	this.instance.setTransform(-61,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61,-15,122,30);
p.frameBounds = [rect];


(lib.banka1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka1_img();
	this.instance.setTransform(-61,-91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61,-91,122,182);
p.frameBounds = [rect];


(lib.bags_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgjDAlqMgDUhGxIDCAAIAAjCMBIFgBgMABoBLTgAGojoQAKAHAAAEIgDALIgEAJIg1AaQgOAHgOARIgmAkQgkAkAAAEQAAADAEAFIAPAGQAHACAKAAQAVgBAZgQQAOgKAVgTQATgQAMgCQAogLAsgOIA7AQQA6APAeAAQAYAAAIgDQANgDAZgNQAAgbgEgfQgFgtgMggQhFgUhEgQIgagSIgvghIgagRQgSgLgIgHQgbgWgWgJQitAWgRACQgTABgLAFQgMAFgUAOQgVAOgjAcQg2AtAAAIIABAGQABAKAHAFQADADAEAAQAHABAMAAQAYAAAXgVQAdgaARgNIADgCQAGgCAKgBIAMgCIgYAJQgGADgFAHIgPATQhZBeAAAGQAAAGADADIAKALQAGACASAAQAbAAAcgXIA8g1IAkgbIBdgUIhkAyQgaAOgGAHIgyA2QgZAdAAAKQAAAKABABQACAEANAHQAIACAJAAQAZAAAagbIAwgyQAIgHAigMIBpgmIAPgGIAJAFgAsHqYIiDCIQgeAfgYAIIhgC8IANADQAhAHANAAQAfABAzgXQA2gXArgkIAAAAQAbAIApAIQAcAFAJAIQALAJAWALQAbANAUAAQAMAAAKgHQAKgFAHgMIgdgVQgkgcgZgPQgigPgjgJIgcgIQgFgIAAgHQAAgNAKgLIAHgFQAPgCAcAAIAnADIAPABIAWACQAfANA5AkQA6AlARAAQAKAAAJgHQANgIgBgQQgfgagYgRQgvgigrgZIhMgQIAEgBQAYgBAQAAIAiAAQALAAAcATIAsAeQAuAbAYAAQALAAAPgHIACgCIAFgDIACgDIAEgHQAFgJAAgDQAAgGgzghIgdgTQg4glgWgPQAHADAIABIASAJQAKAFASALQAMAGARAGQATAHANACIAFAAIADABQAEAAAFgCQAHgFAIgKQALgNgBgMIiuhRg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:75.1,y:31.1}).wait(2).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.bag01();
	this.instance.setTransform(-0.8,0);

	this.instance_1 = new lib.bag02();
	this.instance_1.setTransform(88.2,-7);

	this.instance.mask = this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.8,0,248,224);
p.frameBounds = [rect, new cjs.Rectangle(88.2,-7,131,261), null];


(lib.bag_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bag02();
	this.instance.setTransform(-24.2,-84.9,0.605,0.605,10.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmVMMIBl5MIDugpIGUNSIBEInIqpFag");
	this.shape.setTransform(-2.6,-4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.6,-91.4,107.3,176.4);
p.frameBounds = [rect];


(lib.bag_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bag01();
	this.instance.setTransform(-75,-67.7,0.605,0.605);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsLC4IIzutICLgQINZNsItRKfg");
	this.shape.setTransform(0.8,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.2,-72.4,156.1,154.9);
p.frameBounds = [rect];


(lib.back1_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.back1_23_img();
	this.instance.setTransform(-49,-27.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-27.5,98,55);
p.frameBounds = [rect];


(lib.back1_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.back1_22_img();
	this.instance.setTransform(-49,-27.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-27.5,98,55);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_little_heart_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.little_heart_8_img();
	this.instance.setTransform(-45,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-150,90,300);
p.frameBounds = [rect];


(lib.body_little_heart_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.little_heart_1_img();
	this.instance.setTransform(-45,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-150,90,300);
p.frameBounds = [rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.big_bang_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.big_bang_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.big_bang_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.big_bang_img();
	this.instance.setTransform(-4,-4,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-4,-4,8,8);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.flipping_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.flipping_2_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.flipping_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.flipping_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,230);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(220));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,480.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top05();
	this.instance.setTransform(93,-66,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.8,-90,190.8,124.9);
p.frameBounds = [rect];


(lib.top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top04();
	this.instance.setTransform(93,-70,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.4,-90,194.4,163.1);
p.frameBounds = [rect];


(lib.top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top03();
	this.instance.setTransform(53,-81,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.3,-90,112.3,103.3);
p.frameBounds = [rect];


(lib.top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top02();
	this.instance.setTransform(93,-66,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.4,-90,191.4,123.1);
p.frameBounds = [rect];


(lib.top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top01();
	this.instance.setTransform(96,-73,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96,-90,192,180.1);
p.frameBounds = [rect];


(lib.top_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top5();
	this.instance.setTransform(0.4,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvSIGIgCjlINMutID0gHINpMWIkjGTIyiB+g");
	this.shape.setTransform(1.4,62.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.4,-3.3,196.9,132.2);
p.frameBounds = [rect];


(lib.top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top4();
	this.instance.setTransform(-0.8,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvsDhIBDjNIMYtXIFNgIIMxKPIkON3IyiCRg");
	this.shape.setTransform(-5.1,82.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.6,-1.7,201.2,169);
p.frameBounds = [rect];


(lib.top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top3();
	this.instance.setTransform(0.2,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApzluIG5jWIKXgXICXDoIjdOVItAA6g");
	this.shape.setTransform(0.9,52.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.9,-7.9,125.7,121);
p.frameBounds = [rect];


(lib.top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top2();
	this.instance.setTransform(-0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au/HzIgfh/INiwFIC5gEIOiLOIkuHAIt1Cdg");
	this.shape.setTransform(-0.8,60.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.9,-5.8,198.3,132.5);
p.frameBounds = [rect];


(lib.top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top1();
	this.instance.setTransform(0,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvdCxIgHg+IH0rzIGxkqID+gHIMmLHIpfSHImgAVg");
	this.shape.setTransform(0.9,88.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.8,-6.2,199.6,189.3);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else if (lang_str == "ja")
		{
			this.body_mc.gotoAndStop("ja");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-135,309,293);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_cartoon_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_cartoon_3_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-121,260,242);
p.frameBounds = [rect];


(lib.title_cartoon_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_cartoon_2_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-146,310,291);
p.frameBounds = [rect];


(lib.title_cartoon_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_cartoon_1_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116,-81,232,162);
p.frameBounds = [rect];


(lib.tights_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.tail_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.socks_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.socks5();
	this.instance.setTransform(-39.5,-78.9,0.464,0.464);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(1,-81.1,0.796,0.796);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.5,-103,141.4,288.4);
p.frameBounds = [rect];


(lib.socks_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.socks4();
	this.instance.setTransform(-39.5,-78.9,0.464,0.464);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(1,-81.1,0.796,0.796);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.5,-103,141.4,288.4);
p.frameBounds = [rect];


(lib.socks_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.socks3cl_img();
	this.instance.setTransform(-28.8,-75.9,0.543,0.543);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(0,-74.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-101.6,98,196.2);
p.frameBounds = [rect];


(lib.socks_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.socks2_img();
	this.instance.setTransform(-39.5,-77.9,0.464,0.464);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_22();
	this.instance_1.setTransform(1,-81.1,0.796,0.796);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.5,-103,141.9,282);
p.frameBounds = [rect];


(lib.socks_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.socks1cl_img();
	this.instance.setTransform(-28.8,-75.9,0.543,0.543);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(0,-74.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-101.6,98,203.3);
p.frameBounds = [rect];


(lib.shadows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.scarf_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.pp2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 1
	this.instance = new lib.pp22();
	this.instance.setTransform(6.5,-7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:0.73,y:3},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.5,-51.5,188,89);
p.frameBounds = [rect, new cjs.Rectangle(-87.5,-49.9,188,87.3), new cjs.Rectangle(-87.5,-48.3,188,85.6), new cjs.Rectangle(-87.5,-46.7,188,83.9), new cjs.Rectangle(-87.5,-45.2,188,82.2), new cjs.Rectangle(-87.5,-43.6,188,80.4), new cjs.Rectangle(-87.5,-42,188,78.7), new cjs.Rectangle(-87.5,-40.5,188,77), new cjs.Rectangle(-87.5,-38.9,188,75.3), new cjs.Rectangle(-87.5,-37.3,188,73.6), new cjs.Rectangle(-87.5,-35.8,188,71.9), new cjs.Rectangle(-87.5,-34.2,188,70.2), new cjs.Rectangle(-87.5,-32.7,188,68.5), new cjs.Rectangle(-87.5,-31.1,188,66.7), new cjs.Rectangle(-87.5,-29.5,188,65)];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AguGjQghggAAguQAAgtAhggIEGkIIkGkFQghghAAguQAAgtAhgfQAgghAqAAQAuAAAgAhIFWFVQAgAfgBAsQABAtggAhIlWFVQggAfguAAQgqAAgggfgAm/GjQgfggAAguQAAgtAfggIEJkIIkJkFQgfghAAguQAAgtAfgfQAgghAuAAQAtAAAgAhIFUFVQAfAfABAsQgBAtgfAhIlUFVQggAfgtAAQguAAgggfg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},30).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcAAk2QAAk2DcjbQDcjcE1ABQE2gBDcDcQDbDcAAE1QAAE2jbDcQjcDck2gBQk1ABjcjcg");
	this.shape.setTransform(-3.9,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AmUEZIjDgZQA8jwg8kPIC4gKIAqkZIPNIlIu/Igg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},30).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsJXIAAyuIXZAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lovemeter2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter_arrow();
	this.instance.setTransform(-85.9,0,1,1,0,0,0,-85.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-5.5},10).to({rotation:0},11).wait(9));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84,-14.5,168,29);
p.frameBounds = [rect, new cjs.Rectangle(-84.1,-15.9,168.3,30.5), new cjs.Rectangle(-84.2,-17.4,168.5,32), new cjs.Rectangle(-84.4,-19,168.7,33.5), new cjs.Rectangle(-84.5,-20.5,168.9,35), new cjs.Rectangle(-84.6,-22,169.1,36.5), new cjs.Rectangle(-84.8,-24,169.4,38.5), new cjs.Rectangle(-85,-25.5,169.5,40), new cjs.Rectangle(-85.1,-27.1,169.6,41.5), new cjs.Rectangle(-85.2,-28.6,169.8,43), new cjs.Rectangle(-85.4,-30.6,170,44.9), new cjs.Rectangle(-85.2,-28.7,169.8,43), new cjs.Rectangle(-85,-27.1,169.7,41.5), new cjs.Rectangle(-85,-25.7,169.6,40.1), new cjs.Rectangle(-84.8,-24.2,169.4,38.7), new cjs.Rectangle(-84.7,-22.8,169.2,37.2), new cjs.Rectangle(-84.6,-21.3,169,35.7), new cjs.Rectangle(-84.4,-19.8,168.8,34.3), new cjs.Rectangle(-84.3,-18.4,168.6,32.8), new cjs.Rectangle(-84.1,-16.9,168.4,31.4), new cjs.Rectangle(-84.1,-15.4,168.1,29.9), rect=new cjs.Rectangle(-84,-14.5,168,29), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lovemeter_l5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(0.2,94.8,1,1,-104.9,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:0.1,rotation:-178.1,x:0.3,y:94.7},14).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-234,-109,468,218.2), new cjs.Rectangle(-234,-109,468,218.3)];


(lib.lovemeter_l4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(0.2,94.8,1,1,-104.9,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect];


(lib.lovemeter_l3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(-0.6,84.1,1,1,-41.7,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-104.9,x:0.2,y:94.8},19).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lovemeter_l2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(-0.6,84.1,1,1,-41.7,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect];


(lib.lovemeter_l1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(-0.6,84,1,1,0,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-41.7,y:84.1},14).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lovemeter = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lovemeter2();
	this.instance.setTransform(-0.6,84,1,1,0,0,0,-84,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.lovemeter1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234,-109,468,218);
p.frameBounds = [rect];


(lib.lips_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.jewelry_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.hero_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hf
	this.instance = new lib.hf5_img();
	this.instance.setTransform(131.8,6.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// lash
	this.instance_1 = new lib.eyes();
	this.instance_1.setTransform(437.4,284.8,1.097,1.097,0,-4.4,175.6,-9.6,38.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// lips
	this.instance_2 = new lib.lips1_img();
	this.instance_2.setTransform(330.1,323.8,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// shad
	this.instance_3 = new lib.shadows5_img();
	this.instance_3.setTransform(242.7,213.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// eyebrows
	this.instance_4 = new lib.eyebr1();
	this.instance_4.setTransform(357.6,221.4,1.131,1.131,0,0,0,79.3,9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// rouge
	this.instance_5 = new lib.rouge_1();
	this.instance_5.setTransform(244.9,284);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// head
	this.instance_6 = new lib.head_img();
	this.instance_6.setTransform(232.2,121.1,1.131,1.131);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// jewels
	this.instance_7 = new lib.jewels1_img();
	this.instance_7.setTransform(229.4,308.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// dr
	this.instance_8 = new lib.dress_m();
	this.instance_8.setTransform(366.2,490.9,1,1,0,0,0,159.8,131.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// sh
	this.instance_9 = new lib.shoes02_img();
	this.instance_9.setTransform(286.7,968.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// socks
	this.instance_10 = new lib.socks1_img();
	this.instance_10.setTransform(275.4,731);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// body
	this.instance_11 = new lib.body1();
	this.instance_11.setTransform(210.1,338.5,1.131,1.131);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// shad
	this.instance_12 = new lib.shadow();
	this.instance_12.setTransform(240.2,1036.1,1.131,1.131);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// wings
	this.instance_13 = new lib.wings1();
	this.instance_13.setTransform(74.8,294.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// tail
	this.instance_14 = new lib.tail1();
	this.instance_14.setTransform(332.2,533);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// hb
	this.instance_15 = new lib.hb5_img();
	this.instance_15.setTransform(115.1,114.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(74.8,6.5,672.4,1121.1);
p.frameBounds = [rect];


(lib.hero = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// headdress
	this.headdress = new lib.horns_all();
	this.headdress.setTransform(360.4,125.7);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// bag
	this.bag = new lib.bags_all();
	this.bag.setTransform(417.4,626.5,1,1,0,0,0,127.3,115.5);

	this.timeline.addTween(cjs.Tween.get(this.bag).wait(1));

	// glasses
	this.glasses = new lib.glasses();
	this.glasses.setTransform(381.1,298.4,1,1,0,0,0,147.2,63.5);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// fringe
	this.fringe = new lib.hf();
	this.fringe.setTransform(365.5,174.8,1,1,0,0,0,131.3,125.6);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// body
	this.instance = new lib.eyes();
	this.instance.setTransform(437.4,284.8,1.097,1.097,0,-4.4,175.6,-9.6,38.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// lips
	this.lips = new lib.lips();
	this.lips.setTransform(358.5,338.9,1,1,0,0,0,28.4,15.2);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.shadows();
	this.shadows.setTransform(361.8,276.4,1,1,0,0,0,107.7,47.5);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// eyebrows
	this.instance_1 = new lib.eyebr1();
	this.instance_1.setTransform(357.6,221.4,1.131,1.131,0,0,0,79.3,9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// blush
	this.blush = new lib.rouge();
	this.blush.setTransform(365.1,322.9,1,1,0,0,0,117.4,26.1);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// skinSecond
	this.skinSecond = new lib.heads_all();
	this.skinSecond.setTransform(365.6,244.3,1,1,0,0,0,133.4,123.2);

	this.timeline.addTween(cjs.Tween.get(this.skinSecond).wait(1));

	// jewelry
	this.jewelry = new lib.jewels_all();
	this.jewelry.setTransform(359.9,354);

	this.timeline.addTween(cjs.Tween.get(this.jewelry).wait(1));

	// scarf
	this.scarf = new lib.scarf_all();
	this.scarf.setTransform(366.1,477.2);

	this.timeline.addTween(cjs.Tween.get(this.scarf).wait(1));

	// dress
	this.dress = new lib.dress();
	this.dress.setTransform(366.2,490.9,1,1,0,0,0,159.8,131.9);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.tops();
	this.top.setTransform(366.2,490.9,1,1,0,0,0,159.8,131.9);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.bots();
	this.bottom.setTransform(342.8,583.2,1,1,0,0,0,128.4,88.7);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.shoes();
	this.shoes.setTransform(424.5,1040.7,1,1,0,0,0,143.5,77);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// tights
	this.tights = new lib.socks();
	this.tights.setTransform(392.9,933.6,1,1,0,0,0,120.5,207.6);

	this.timeline.addTween(cjs.Tween.get(this.tights).wait(1));

	// skin
	this.skin = new lib.bodies_all();
	this.skin.setTransform(412,715,1.131,1.131,0,0,0,217.5,410);

	this.timeline.addTween(cjs.Tween.get(this.skin).wait(1));

	// body
	this.instance_2 = new lib.shadow();
	this.instance_2.setTransform(240.2,1036.1,1.131,1.131);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// wings
	this.wings = new lib.wings_all();
	this.wings.setTransform(350.8,456.1,1,1,0,0,0,335.4,189.6);

	this.timeline.addTween(cjs.Tween.get(this.wings).wait(1));

	// tail
	this.tail = new lib.tail_all();
	this.tail.setTransform(539.7,699);

	this.timeline.addTween(cjs.Tween.get(this.tail).wait(1));

	// hair
	this.hair = new lib.hb();
	this.hair.setTransform(369.6,474.6,1,1,0,0,0,299.1,474.6);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(11,2,736.2,1132.4);
p.frameBounds = [rect];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.g1_standup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.new_girl_kist1();
	this.instance.setTransform(-81.5,-9.4,0.752,0.752,-138.1,0,0,16.1,33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.new_girl_hand();
	this.instance_1.setTransform(-72.9,-67.7,0.752,0.752,0,-127,53,-25,25.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.new_girl_head4();
	this.instance_2.setTransform(-25.1,-175.3,0.752,0.752,-1,0,0,0.1,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-56.3,-127.3,0.752,0.752,-25.3,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(-14.1,-68.9,0.752,0.752,-4.2,0,0,-2.4,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(-8.7,-20,0.752,0.752,-4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-35.2,-26.9,0.752,0.752,9.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(26.7,113.4,0.752,0.752,5.7,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(-17.5,-21.9,0.752,0.752,-10.1,0,0,-16,-81.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(-28.3,125.3,0.752,0.752,19.7,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(43.3,-19.1,0.752,0.752,0,127,-53,16,32.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(21.1,-70.6,0.752,0.752,111.5,0,0,-25,26);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(11.5,-130.9,0.752,0.752,0,38.5,-141.5,27,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-159.9,-356.7,266.6,656.7);
p.frameBounds = [rect];


(lib.g1_sitdown = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 8
	this.instance = new lib.new_girl_head1();
	this.instance.setTransform(-3.7,-141.8,0.752,0.752,0,0,0,0,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:7.3,y:-101.4},14).wait(1));

	// Слой 7
	this.instance_1 = new lib.new_girl_kist1();
	this.instance_1.setTransform(-107.7,-4.5,0.752,0.752,-95.8,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-151,x:-23.1,y:62.9},14).wait(1));

	// Слой 6
	this.instance_2 = new lib.new_girl_hand();
	this.instance_2.setTransform(-68.6,-40,0.752,0.752,0,-86.5,93.5,-25,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:-24.9,skewX:-139.9,skewY:40.1,x:-27.7,y:4.2},14).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-40.1,-96.4,0.752,0.752,-14.5,0,0,27.2,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:27.1,regY:-27,rotation:-44.7,x:-29.2,y:-55.9},14).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(-0.6,-34.9,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:10.4,y:5.5},14).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(1.2,14.3,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:12.2,y:54.7},14).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-24.8,5.3,0.752,0.752,0,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:-46.5,x:-13.8,y:45.8},14).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(-1.6,151,0.752,0.752,0,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:9.9,x:111.3,y:130.7},14).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(14.6,11.7,0.752,0.752,6.2,0,0,-16.2,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:-16.1,rotation:-48.5,x:3.6,y:52.1},14).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(23.5,146.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({x:122.8,y:124.7},14).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(107.9,-3.2,0.752,0.752,0,95.8,-84.2,16,32.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regY:33,skewX:62.1,skewY:-117.9,x:101,y:12.4},14).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(62.1,-35.8,0.752,0.752,80.3,0,0,-25.1,26);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regX:-25,regY:26.1,rotation:46.6,x:44.9,y:10.7},14).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(29.4,-94.8,0.752,0.752,0,14.5,-165.5,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({regY:-27.1,skewX:42.7,skewY:-137.3,x:40.5,y:-54.4},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165.1,-320.9,330.2,641.9);
p.frameBounds = [rect, new cjs.Rectangle(-159,-317.9,323.5,638.1), new cjs.Rectangle(-152.8,-315,316.5,634.5), new cjs.Rectangle(-146.2,-312.2,310.2,631.1), new cjs.Rectangle(-139.3,-309.3,304,627.5), new cjs.Rectangle(-132.3,-306.4,297.7,623.8), new cjs.Rectangle(-130.6,-303.5,296.4,620.3), new cjs.Rectangle(-129.8,-300.6,296.1,616.4), new cjs.Rectangle(-129,-297.7,295.6,612.8), new cjs.Rectangle(-128.2,-294.8,295.1,609), new cjs.Rectangle(-127.4,-291.9,294.4,605.3), new cjs.Rectangle(-126.6,-289,293.6,601.6), new cjs.Rectangle(-125.8,-286.2,296.2,597.8), new cjs.Rectangle(-125.1,-283.3,302.5,593.8), new cjs.Rectangle(-124.2,-280.5,308.9,590.3)];


(lib.g1_sit4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 16
	this.instance = new lib.omg();
	this.instance.setTransform(6,-216.1,0.369,0.369);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({scaleX:1,scaleY:1,x:15.2,y:-302.5,alpha:1},13).to({scaleX:1.24,scaleY:1.24,x:76.8,y:-348.5,alpha:0.012},9).to({_off:true},1).wait(8));

	// Слой 7
	this.instance_1 = new lib.new_girl_kist1();
	this.instance_1.setTransform(-23.1,62.9,0.752,0.752,-151,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-235,x:21.9,y:24.2},4).to({regX:16.1,regY:33.1,rotation:-297.6,x:-19.9,y:-39.8},5).wait(23).to({regY:33,rotation:-256.8,x:-1.5,y:-14},3).to({regY:33.1,rotation:-192.4,x:-34.2,y:-1.2},2).to({regY:33,rotation:-138.1,x:-81.5,y:-9.4},2).wait(1));

	// Слой 6
	this.instance_2 = new lib.new_girl_hand();
	this.instance_2.setTransform(-27.7,4.2,0.752,0.752,0,-139.9,40.1,-24.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:-25,regY:25.8,skewX:-286.4,skewY:-106.4,x:-48.4,y:11.8},9).wait(23).to({regY:25.7,skewX:-127,skewY:53,x:-72.9,y:-67.7},7).wait(1));

	// Слой 8
	this.instance_3 = new lib.new_girl_head4();
	this.instance_3.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:0.1,rotation:-7,x:-38.1,y:-100.6},9).wait(23).to({rotation:-1,x:-25.1,y:-175.3},7).wait(1));

	// Слой 5
	this.instance_4 = new lib.new_girl_hand_top();
	this.instance_4.setTransform(-29.2,-55.9,0.752,0.752,-44.7,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regY:-26.9,rotation:-58.2,x:-62.9,y:-47.9},9).wait(23).to({regY:-27,rotation:-25.3,x:-56.3,y:-127.3},7).wait(1));

	// Слой 4
	this.instance_5 = new lib.new_girl_body();
	this.instance_5.setTransform(10.4,5.5,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regY:63.7,rotation:-13.5,x:-10.2,y:2.7},9).wait(23).to({regX:-2.4,regY:63.6,rotation:-4.2,x:-14.1,y:-68.9},7).wait(1));

	// Слой 3
	this.instance_6 = new lib.new_girl_bottom();
	this.instance_6.setTransform(12.2,54.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:-13.5,x:3.1,y:50},9).wait(23).to({rotation:-4.2,x:-8.7,y:-20},7).wait(1));

	// Слой 11
	this.instance_7 = new lib.new_girl_leg_top();
	this.instance_7.setTransform(-13.8,45.8,0.752,0.752,-46.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:-59.9,x:-24.3,y:47.4},9).wait(23).to({rotation:9.5,x:-35.2,y:-26.9},7).wait(1));

	// Слой 10
	this.instance_8 = new lib.new_girl_leg();
	this.instance_8.setTransform(111.3,130.7,0.752,0.752,9.9,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({rotation:-3.5,x:117.1,y:100.9},9).wait(23).to({rotation:5.7,x:26.7,y:113.4},7).wait(1));

	// Слой 9
	this.instance_9 = new lib.new_girl_leg_top();
	this.instance_9.setTransform(3.6,52.1,0.752,0.752,-48.5,0,0,-16.1,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({rotation:-62,x:-6,y:49.5},9).wait(23).to({regX:-16,regY:-81.8,rotation:-10.1,x:-17.5,y:-21.9},7).wait(1));

	// Слой 2
	this.instance_10 = new lib.new_girl_leg();
	this.instance_10.setTransform(122.8,124.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({rotation:10.5,x:126.9,y:92.3},9).wait(23).to({rotation:19.7,x:-28.3,y:125.3},7).wait(1));

	// Слой 13
	this.instance_11 = new lib.new_girl_kist1();
	this.instance_11.setTransform(101,12.4,0.752,0.752,0,62.1,-117.9,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({skewX:117.8,skewY:-62.2,x:54.5,y:42.6},9).wait(23).to({regY:32.9,skewX:127,skewY:-53,x:43.3,y:-19.1},7).wait(1));

	// Слой 12
	this.instance_12 = new lib.new_girl_hand();
	this.instance_12.setTransform(44.9,10.7,0.752,0.752,46.6,0,0,-25,26.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({regX:-25.1,regY:26,rotation:102.3,x:24.3,y:-4.8},9).wait(23).to({regX:-25,rotation:111.5,x:21.1,y:-70.6},7).wait(1));

	// Слой 1
	this.instance_13 = new lib.new_girl_hand_top();
	this.instance_13.setTransform(40.5,-54.4,0.752,0.752,0,42.7,-137.3,27.1,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({regY:-27,skewX:29.3,skewY:-150.7,x:5.1,y:-62.6},9).wait(23).to({regX:27,regY:-27.1,skewX:38.5,skewY:-141.5,x:11.5,y:-130.9},7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.2,-280.5,308.9,590.3);
p.frameBounds = [rect, new cjs.Rectangle(-131.6,-282,316.8,587.3), new cjs.Rectangle(-138.9,-283.7,324.7,584.6), new cjs.Rectangle(-146.3,-285.2,332.6,581.5), new cjs.Rectangle(-153.5,-286.7,340.4,578.3), new cjs.Rectangle(-160.8,-288.3,348.1,575), new cjs.Rectangle(-168.1,-289.7,356,571.5), new cjs.Rectangle(-175.4,-291.1,363.6,568.8), new cjs.Rectangle(-182.6,-292.6,372.2,567.4), new cjs.Rectangle(-190.5,-294.4,385.1,566.2), rect=new cjs.Rectangle(-189.9,-294,384.4,565.7), rect, rect, rect, rect, new cjs.Rectangle(-189.9,-298.5,384.4,570.3), new cjs.Rectangle(-189.9,-308.3,384.4,580), new cjs.Rectangle(-189.9,-318.1,384.4,589.8), new cjs.Rectangle(-189.9,-327.8,384.4,599.6), new cjs.Rectangle(-189.9,-337.6,384.4,609.3), new cjs.Rectangle(-189.9,-347.4,384.4,619.1), new cjs.Rectangle(-189.9,-357.2,384.4,628.9), new cjs.Rectangle(-189.9,-367,384.4,638.7), new cjs.Rectangle(-189.9,-373.8,384.4,645.5), new cjs.Rectangle(-189.9,-380.6,384.4,652.3), new cjs.Rectangle(-189.9,-387.5,384.4,659.3), new cjs.Rectangle(-189.9,-394.3,384.4,666.1), new cjs.Rectangle(-189.9,-401.2,384.4,672.9), new cjs.Rectangle(-189.9,-408,384.4,679.7), new cjs.Rectangle(-189.9,-414.9,384.4,686.6), new cjs.Rectangle(-189.9,-421.7,384.4,693.5), new cjs.Rectangle(-189.9,-428.6,384.4,700.3), new cjs.Rectangle(-190.5,-294.4,385.1,566.2), new cjs.Rectangle(-185.8,-303.2,363.2,576.5), new cjs.Rectangle(-181.8,-312.3,342.6,587.3), new cjs.Rectangle(-177.1,-321,322.8,601.1), new cjs.Rectangle(-173,-330.1,305.9,615.4), new cjs.Rectangle(-168.2,-338.7,288.4,628.9), new cjs.Rectangle(-164,-347.7,271.5,642.8), new cjs.Rectangle(-159.9,-356.7,266.6,656.7)];


(lib.g1_sit3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.new_girl_kist1();
	this.instance.setTransform(-23.1,62.9,0.752,0.752,-151,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.new_girl_hand();
	this.instance_1.setTransform(-27.7,4.2,0.752,0.752,0,-139.9,40.1,-24.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.new_girl_head2();
	this.instance_2.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-29.2,-55.9,0.752,0.752,-44.7,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(10.4,5.5,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(12.2,54.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-13.8,45.8,0.752,0.752,-46.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(111.3,130.7,0.752,0.752,9.9,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(3.6,52.1,0.752,0.752,-48.5,0,0,-16.1,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(122.8,124.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(101,12.4,0.752,0.752,0,62.1,-117.9,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(44.9,10.7,0.752,0.752,46.6,0,0,-25,26.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(40.5,-54.4,0.752,0.752,0,42.7,-137.3,27.1,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.2,-280.5,308.9,590.3);
p.frameBounds = [rect];


(lib.g1_sit2_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.new_girl_kist1();
	this.instance.setTransform(-23.1,62.9,0.752,0.752,-151,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.new_girl_hand();
	this.instance_1.setTransform(-27.7,4.2,0.752,0.752,0,-139.9,40.1,-24.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.new_girl_head1();
	this.instance_2.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-29.2,-55.9,0.752,0.752,-44.7,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(10.4,5.5,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(12.2,54.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-13.8,45.8,0.752,0.752,-46.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(111.3,130.7,0.752,0.752,9.9,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(3.6,52.1,0.752,0.752,-48.5,0,0,-16.1,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(122.8,124.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(101,12.4,0.752,0.752,0,62.1,-117.9,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(44.9,10.7,0.752,0.752,46.6,0,0,-25,26.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(40.5,-54.4,0.752,0.752,0,42.7,-137.3,27.1,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.2,-280.5,308.9,590.3);
p.frameBounds = [rect];


(lib.g1_sit2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 16
	this.instance = new lib.bokal3();
	this.instance.setTransform(13.2,-101.7,0.246,0.246,6.7,0,0,-35.4,6);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(44).to({_off:false},0).to({regX:-35.5,scaleX:1,scaleY:1,alpha:1},6).to({regX:-35.6,scaleX:1.18,scaleY:1.18,rotation:51.9,x:86.5,y:-84.2,alpha:0.012},5).to({_off:true},1).wait(9));

	// Слой 7
	this.instance_1 = new lib.new_girl_kist1();
	this.instance_1.setTransform(-23.1,62.9,0.752,0.752,-151,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-260.8,x:68.1,y:-23.5},14).wait(8).to({regX:10.1,regY:30.2,rotation:-306,x:51.7,y:-48.1},7).wait(15).to({regX:16,regY:33,rotation:-260.8,x:68.1,y:-23.5},6).wait(9).to({rotation:-151,x:-23.1,y:62.9},5).wait(1));

	// Слой 6
	this.instance_2 = new lib.new_girl_hand();
	this.instance_2.setTransform(-27.7,4.2,0.752,0.752,0,-139.9,40.1,-24.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:-25.1,skewX:-249.7,skewY:-69.7,x:14.5,y:0.8},14).to({skewY:-69.7},8).to({regX:-25,regY:25.8,skewX:-275.9,skewY:-95.9,x:15.2,y:2.2},7).wait(15).to({regX:-25.1,regY:25.9,skewX:-249.7,skewY:-69.7,x:14.5,y:0.8},6).wait(9).to({regX:-24.9,skewX:-139.9,skewY:40.1,x:-27.7,y:4.2},5).wait(1));

	// Слой 15
	this.instance_3 = new lib.bokal1();
	this.instance_3.setTransform(101.6,-66,0.826,0.826);
	this.instance_3._off = true;

	this.instance_4 = new lib.bokal2();
	this.instance_4.setTransform(50.3,-81.8,0.826,0.826,-50.2);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({_off:false},0).wait(8).to({_off:true,rotation:-50.2,x:50.3,y:-81.8},7).wait(15).to({_off:false,rotation:0,x:101.6,y:-66},6).wait(9).to({_off:true},1).wait(5));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22).to({_off:false},7).wait(15).to({_off:true,rotation:0,x:101.6,y:-66},6).wait(15));

	// Слой 8
	this.instance_5 = new lib.new_girl_head1();
	this.instance_5.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);

	this.instance_6 = new lib.new_girl_head3();
	this.instance_6.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);
	this.instance_6._off = true;

	this.instance_7 = new lib.new_girl_head2();
	this.instance_7.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(22).to({_off:true},7).wait(36));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(22).to({_off:false},7).to({_off:true},15).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({_off:false},15).wait(21));

	// Слой 5
	this.instance_8 = new lib.new_girl_hand_top();
	this.instance_8.setTransform(-29.2,-55.9,0.752,0.752,-44.7,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({rotation:-77,x:-19.3,y:-54.7},14).wait(45).to({rotation:-44.7,x:-29.2,y:-55.9},5).wait(1));

	// Слой 4
	this.instance_9 = new lib.new_girl_body();
	this.instance_9.setTransform(10.4,5.5,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(65));

	// Слой 3
	this.instance_10 = new lib.new_girl_bottom();
	this.instance_10.setTransform(12.2,54.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(65));

	// Слой 11
	this.instance_11 = new lib.new_girl_leg_top();
	this.instance_11.setTransform(-13.8,45.8,0.752,0.752,-46.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(65));

	// Слой 10
	this.instance_12 = new lib.new_girl_leg();
	this.instance_12.setTransform(111.3,130.7,0.752,0.752,9.9,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(65));

	// Слой 9
	this.instance_13 = new lib.new_girl_leg_top();
	this.instance_13.setTransform(3.6,52.1,0.752,0.752,-48.5,0,0,-16.1,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(65));

	// Слой 2
	this.instance_14 = new lib.new_girl_leg();
	this.instance_14.setTransform(122.8,124.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(65));

	// Слой 13
	this.instance_15 = new lib.new_girl_kist1();
	this.instance_15.setTransform(101,12.4,0.752,0.752,0,62.1,-117.9,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(65));

	// Слой 12
	this.instance_16 = new lib.new_girl_hand();
	this.instance_16.setTransform(44.9,10.7,0.752,0.752,46.6,0,0,-25,26.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(65));

	// Слой 1
	this.instance_17 = new lib.new_girl_hand_top();
	this.instance_17.setTransform(40.5,-54.4,0.752,0.752,0,42.7,-137.3,27.1,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.2,-280.5,308.9,590.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3), rect=new cjs.Rectangle(-124.2,-280.4,308.9,590.2), rect, rect, rect, new cjs.Rectangle(-124.2,-280.5,308.9,590.3)];


(lib.g1_sit = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.new_girl_head1();
	this.instance.setTransform(7.3,-101.4,0.752,0.752,0,0,0,0,105.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.new_girl_kist1();
	this.instance_1.setTransform(-23.1,62.9,0.752,0.752,-151,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.new_girl_hand();
	this.instance_2.setTransform(-27.7,4.2,0.752,0.752,0,-139.9,40.1,-24.9,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-29.2,-55.9,0.752,0.752,-44.7,0,0,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(10.4,5.5,0.752,0.752,0,0,0,-2.5,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(12.2,54.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-13.8,45.8,0.752,0.752,-46.5,0,0,-19.6,-97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(111.3,130.7,0.752,0.752,9.9,0,0,-31.8,-105.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(3.6,52.1,0.752,0.752,-48.5,0,0,-16.1,-81.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(122.8,124.7,0.752,0.752,24,0,0,-21.9,-97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(101,12.4,0.752,0.752,0,62.1,-117.9,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(44.9,10.7,0.752,0.752,46.6,0,0,-25,26.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(40.5,-54.4,0.752,0.752,0,42.7,-137.3,27.1,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.2,-280.5,308.9,590.3);
p.frameBounds = [rect];


(lib.g1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.new_girl_head1();
	this.instance.setTransform(-3.7,-220.9,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.new_girl_kist1();
	this.instance_1.setTransform(-107.7,-4.5,0.752,0.752,-95.8,0,0,16,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.new_girl_hand();
	this.instance_2.setTransform(-68.6,-40,0.752,0.752,0,-86.5,93.5,-25,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.new_girl_hand_top();
	this.instance_3.setTransform(-40.1,-96.4,0.752,0.752,-14.5,0,0,27.2,-27.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.new_girl_body();
	this.instance_4.setTransform(1.3,-82.7,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.new_girl_bottom();
	this.instance_5.setTransform(1.2,14.3,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.new_girl_leg_top();
	this.instance_6.setTransform(-10,78.9,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 10
	this.instance_7 = new lib.new_girl_leg();
	this.instance_7.setTransform(22.3,230,0.752,0.752);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 9
	this.instance_8 = new lib.new_girl_leg_top();
	this.instance_8.setTransform(20.1,74.2,0.752,0.752,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.new_girl_leg();
	this.instance_9.setTransform(8.8,220.3,0.752,0.752,24);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.new_girl_kist1();
	this.instance_10.setTransform(107.9,-3.2,0.752,0.752,0,95.8,-84.2,16,32.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.new_girl_hand();
	this.instance_11.setTransform(62.1,-35.8,0.752,0.752,80.3,0,0,-25.1,26);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 1
	this.instance_12 = new lib.new_girl_hand_top();
	this.instance_12.setTransform(29.4,-94.8,0.752,0.752,0,14.5,-165.5,27.1,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165.1,-320.9,330.2,641.9);
p.frameBounds = [rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.dress_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress5();
	this.instance.setTransform(77.3,-77.4,0.503,0.503,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.7,-90,159,183.7);
p.frameBounds = [rect];


(lib.dress_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress4();
	this.instance.setTransform(69.3,-66.4,0.503,0.503,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-90,123.8,199.3);
p.frameBounds = [rect];


(lib.dress_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress3();
	this.instance.setTransform(121.3,-65.4,0.503,0.503,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.9,-90,265.2,358.8);
p.frameBounds = [rect];


(lib.dress_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress2();
	this.instance.setTransform(76.3,-69.4,0.503,0.503,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.7,-90,164,334.1);
p.frameBounds = [rect];


(lib.dress_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress1();
	this.instance.setTransform(136.3,-69.4,0.503,0.503,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-107.2,-90,243.5,257.2);
p.frameBounds = [rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.comics3_text = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_cartoon_3_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.comics3_text_img();
	this.instance_1.setTransform(-130,-121);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-121,260,242);
p.frameBounds = [rect];


(lib.comics2_text = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_cartoon_2_mc();
	this.instance.setTransform(-0.5,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.comics2_text_img();
	this.instance_1.setTransform(-155,-145.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155,-145.5,310,291);
p.frameBounds = [rect];


(lib.comics1_text = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.title_cartoon_1_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.comics1_text_img();
	this.instance_1.setTransform(-116,-81);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116,-81,232,162);
p.frameBounds = [rect];


(lib.closet_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(112,-162);

	this.tail_0 = new lib.tail_0_mc();
	this.tail_0.setTransform(-46.5,-162);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tail_0},{t:this.headdress_0}]}).wait(1));

	// options
	this.headdress_1 = new lib.headdress_1_mc();
	this.headdress_1.setTransform(75,-80);

	this.tail_1 = new lib.tail_1_mc();
	this.tail_1.setTransform(-80,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tail_1},{t:this.headdress_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.6,-260,320.6,220);
p.frameBounds = [rect];


(lib.check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// animation
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_11_img();
	this.instance_1.setTransform(-80,-80);

	this.instance_2 = new lib.check_10_img();
	this.instance_2.setTransform(-80,-80);

	this.instance_3 = new lib.check_9_img();
	this.instance_3.setTransform(-80,-80);

	this.instance_4 = new lib.check_8_img();
	this.instance_4.setTransform(-80,-80);

	this.instance_5 = new lib.check_7_img();
	this.instance_5.setTransform(-80,-80);

	this.instance_6 = new lib.check_6_img();
	this.instance_6.setTransform(-80,-80);

	this.instance_7 = new lib.check_5_img();
	this.instance_7.setTransform(-80,-80);

	this.instance_8 = new lib.check_4_img();
	this.instance_8.setTransform(-80,-80);

	this.instance_9 = new lib.check_3_img();
	this.instance_9.setTransform(-80,-80);

	this.instance_10 = new lib.check_2_img();
	this.instance_10.setTransform(-80,-80);

	this.instance_11 = new lib.check_1_img();
	this.instance_11.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.cartoon_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_32 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(32).call(this.frame_32).wait(1));

	// animation
	this.instance = new lib.comics1_text();
	this.instance.setTransform(111.5,458.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(33));

	// animation
	this.instance_1 = new lib.comics2_text();
	this.instance_1.setTransform(376,169.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(33));

	// animation
	this.instance_2 = new lib.comics3_text();
	this.instance_2.setTransform(695.5,435.9);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({_off:false},0).to({alpha:1},11).wait(13));

	// animation
	this.instance_3 = new lib.comics3();
	this.instance_3.setTransform(891.5,302.4);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:655.5,alpha:1},9).wait(24));

	// animation
	this.instance_4 = new lib.comics2();
	this.instance_4.setTransform(407,302.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(33));

	// animation
	this.instance_5 = new lib.comics1();
	this.instance_5.setTransform(140,302.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(33));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-4.5,24,1041,515.9);
p.frameBounds = [rect, new cjs.Rectangle(-4.5,24,1014.8,515.9), new cjs.Rectangle(-4.5,24,988.5,515.9), new cjs.Rectangle(-4.5,24,962.3,515.9), new cjs.Rectangle(-4.5,24,936.1,515.9), new cjs.Rectangle(-4.5,24,909.9,515.9), new cjs.Rectangle(-4.5,24,883.6,515.9), new cjs.Rectangle(-4.5,24,857.4,515.9), new cjs.Rectangle(-4.5,24,831.2,515.9), rect=new cjs.Rectangle(-4.5,24,830,532.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.cartoon_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// animation
	this.instance = new lib.comics1_text();
	this.instance.setTransform(111.5,458.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.comics2_text();
	this.instance_1.setTransform(376,169.5,0.636,0.636);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},10).wait(29));

	// animation
	this.instance_2 = new lib.comics2();
	this.instance_2.setTransform(407,641.4);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({y:302.4,alpha:1},11).wait(39));

	// animation
	this.instance_3 = new lib.comics1();
	this.instance_3.setTransform(140,302.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-4.5,66.9,603.5,810);
p.frameBounds = [rect, new cjs.Rectangle(-4.5,66.9,603.5,779.2), new cjs.Rectangle(-4.5,66.9,603.5,748.4), new cjs.Rectangle(-4.5,66.9,603.5,717.6), new cjs.Rectangle(-4.5,66.9,603.5,686.8), new cjs.Rectangle(-4.5,66.9,603.5,655.9), new cjs.Rectangle(-4.5,66.9,603.5,625.1), new cjs.Rectangle(-4.5,66.9,603.5,594.3), new cjs.Rectangle(-4.5,66.9,603.5,563.5), new cjs.Rectangle(-4.5,66.9,603.5,532.7), new cjs.Rectangle(-4.5,66.9,603.5,501.8), rect=new cjs.Rectangle(-4.5,66.9,603.5,473), rect, new cjs.Rectangle(-4.5,66.3,603.5,473.6), new cjs.Rectangle(-4.5,61,603.5,478.9), new cjs.Rectangle(-4.5,55.7,603.5,484.2), new cjs.Rectangle(-4.5,50.4,603.5,489.6), new cjs.Rectangle(-4.5,45.1,603.5,494.9), new cjs.Rectangle(-4.5,39.8,603.5,500.1), new cjs.Rectangle(-4.5,34.5,603.5,505.4), new cjs.Rectangle(-4.5,29.2,603.5,510.7), rect=new cjs.Rectangle(-4.5,24,603.5,515.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.cartoon_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_70 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(70).call(this.frame_70).wait(1));

	// animation
	this.instance = new lib.comics1_text();
	this.instance.setTransform(111.5,458.9);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(38).to({_off:false},0).to({alpha:1},9).wait(24));

	// animation
	this.instance_1 = new lib.comics1();
	this.instance_1.setTransform(140,302.4);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({alpha:1},9).wait(33));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,66.9,278,471);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-4.5,66.9,283.5,473), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bot05();
	this.instance.setTransform(89.3,-66,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.7,-90,186,155.1);
p.frameBounds = [rect];


(lib.bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bot04();
	this.instance.setTransform(109.3,-66,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.6,-90,234.9,337.4);
p.frameBounds = [rect];


(lib.bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bot03();
	this.instance.setTransform(105.3,-66,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.4,-90,201.7,182.9);
p.frameBounds = [rect];


(lib.bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bot02();
	this.instance.setTransform(78.3,-65,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.6,-90,144.9,101.8);
p.frameBounds = [rect];


(lib.bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bot01();
	this.instance.setTransform(78.3,-65,0.604,0.604,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.back1_23();
	this.instance_1.setTransform(-1.5,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-90,152.8,128.9);
p.frameBounds = [rect];


(lib.bottom_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom5();
	this.instance.setTransform(-0.7,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au0KLILb3MIGaAFIL0VKIjUEUIwWAgg");
	this.shape.setTransform(-1.9,77.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.4,-6.3,190.5,166.9);
p.frameBounds = [rect];


(lib.bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom4();
	this.instance.setTransform(-0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoLPyIgI0mIEjr6IHPAIIE0KDIhoXSg");
	this.shape.setTransform(3.8,101.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.9,-6,234.9,343.4);
p.frameBounds = [rect];


(lib.bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom3();
	this.instance.setTransform(0.1,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An7N+IoWkhID3qmIJ0t8IEsgFIInLNIEYJaIBNGQIoxDeg");
	this.shape.setTransform(4.6,92.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.6,-4.4,208.6,194.2);
p.frameBounds = [rect];


(lib.bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom2();
	this.instance.setTransform(-0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArFFYIgVhFIHks6IHNgDIIEMYIgmBqIpCDTg");
	this.shape.setTransform(5.6,50.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-5.2,146.4,111.2);
p.frameBounds = [rect];


(lib.bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom1();
	this.instance.setTransform(-0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArKIwIgxhQIHqyRIJfgEIGuTBIgyBVIoRBVg");
	this.shape.setTransform(2.1,66.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.8,-3,153.4,138.9);
p.frameBounds = [rect];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.6,-260,320.6,220);
p.frameBounds = [rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.blush_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.bag_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.b1_sitdown = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(94,293.4,1,1,0,-4.4,175.6,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:32.8,skewY:212.8,x:98.1,y:329.4},14).wait(1));

	// Слой 9
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(-87.6,291.4,1,1,4.4,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:63.9,x:-85.1,y:334.7},14).wait(1));

	// Слой 11
	this.instance_2 = new lib.boy_kist3();
	this.instance_2.setTransform(-91.2,397.9,1,1,0,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:63.7,x:-178.7,y:384.9},14).wait(1));

	// Слой 10
	this.instance_3 = new lib.boy_kist1();
	this.instance_3.setTransform(95.8,393.9,1,1,0,0,180,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:12.1,regY:-43.1,skewX:37.3,skewY:217.3,x:38.7,y:410.3},14).wait(1));

	// Слой 1
	this.instance_4 = new lib.boy_head1();
	this.instance_4.setTransform(5,112.5,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:7.5,y:155.8},14).wait(1));

	// Слой 2
	this.instance_5 = new lib.boy_body();
	this.instance_5.setTransform(0.2,334.5,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:2.7,y:377.7},14).wait(1));

	// Слой 6
	this.instance_6 = new lib.boy_body_b();
	this.instance_6.setTransform(5.5,367.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:8,y:411.2},14).wait(1));

	// Слой 5
	this.instance_7 = new lib.boy_hand_t();
	this.instance_7.setTransform(-67.5,176.6,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:-65,y:219.9},14).wait(1));

	// Слой 4
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(74.6,180.4,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:77.1,y:223.7},14).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(39.6,386.6,1,1,0,0,0,-8.8,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regX:-8.7,rotation:48,x:53,y:420.6},14).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-34.3,388.8,1,1,12.7,0,0,-19,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:-18.9,rotation:56.6,x:-15.3,y:422},14).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(60.4,514.6,1,1,0,0,0,-45,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regX:-45.1,rotation:7.9,x:-30.2,y:523.8},14).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-31.3,527.3,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({x:-106.9,y:526.5},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.7,-135,303.6,936.8);
p.frameBounds = [rect, new cjs.Rectangle(-144.5,-131.9,311.1,935.3), new cjs.Rectangle(-158,-128.8,318.2,933.9), new cjs.Rectangle(-171.2,-125.7,325.1,932.4), new cjs.Rectangle(-184,-122.6,331.6,931.2), new cjs.Rectangle(-196.7,-119.5,337.8,929.7), new cjs.Rectangle(-208.6,-116.4,343.4,928.1), new cjs.Rectangle(-220,-113.3,350.4,926.5), new cjs.Rectangle(-230.9,-110.3,362.2,925.2), new cjs.Rectangle(-241.3,-107.2,373.3,923.6), new cjs.Rectangle(-251.1,-104.1,383.8,921.9), new cjs.Rectangle(-260.3,-101,393.5,920.2), new cjs.Rectangle(-268.8,-97.9,402.5,918.8), new cjs.Rectangle(-276.7,-94.8,410.8,917), new cjs.Rectangle(-284,-91.7,418.6,915.6)];


(lib.b1_sit5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_12 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(12).call(this.frame_12).wait(1));

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:-45.9,skewX:41.3,skewY:-138.7,x:113.4,y:338.9},12).wait(1));

	// Слой 9
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:72.4,x:-68.5,y:317},12).wait(1));

	// Слой 11
	this.instance_2 = new lib.boy_kist3();
	this.instance_2.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:12.1,regY:-43.1,rotation:72.2,x:-168.4,y:352.8},12).wait(1));

	// Слой 10
	this.instance_3 = new lib.boy_kist1();
	this.instance_3.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({skewX:45.8,skewY:-134.2,x:42.7,y:410.1},12).wait(1));

	// Слой 1
	this.instance_4 = new lib.boy_head5();
	this.instance_4.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:3.3,x:49.4,y:153.7},12).wait(1));

	// Слой 2
	this.instance_5 = new lib.boy_body();
	this.instance_5.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({rotation:8.5,x:11.9,y:372.5},12).wait(1));

	// Слой 6
	this.instance_6 = new lib.boy_body_b();
	this.instance_6.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:8.5,x:12.2,y:406.3},12).wait(1));

	// Слой 5
	this.instance_7 = new lib.boy_hand_t();
	this.instance_7.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:8.5,x:-31.6,y:206.4},12).wait(1));

	// Слой 4
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regY:-47.6,skewX:8.5,skewY:188.5,x:108.3,y:231},12).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({rotation:56.5,x:55.4,y:422.3},12).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({rotation:65.1,x:-12.4,y:413.7},12).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({rotation:16.4,x:-42.2,y:512.1},12).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({regX:17.4,rotation:8.5,x:-118.5,y:503.4},12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect, new cjs.Rectangle(-283.1,-92.4,418.9,915.8), new cjs.Rectangle(-282.3,-93.2,419.4,916.5), new cjs.Rectangle(-281.5,-93.9,419.9,917.1), new cjs.Rectangle(-280.8,-94.6,423.7,917.5), new cjs.Rectangle(-279.9,-95.3,427.4,917.8), new cjs.Rectangle(-279.1,-96.1,431.2,918.3), new cjs.Rectangle(-278.3,-96.7,434.9,918.5), new cjs.Rectangle(-277.4,-97.4,438.7,918.7), new cjs.Rectangle(-276.5,-98.1,442.4,919), new cjs.Rectangle(-275.5,-98.8,445.9,919.2), new cjs.Rectangle(-274.6,-99.5,449.5,919.2), new cjs.Rectangle(-273.9,-100.7,454.2,920.1)];


(lib.b1_sit4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.boy_kist1();
	this.instance_1.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.boy_head2();
	this.instance_2.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.boy_hand_t();
	this.instance_3.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 9
	this.instance_4 = new lib.boy_hand_b();
	this.instance_4.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 11
	this.instance_5 = new lib.boy_kist3();
	this.instance_5.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 2
	this.instance_6 = new lib.boy_body();
	this.instance_6.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 6
	this.instance_7 = new lib.boy_body_b();
	this.instance_7.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect];


(lib.b1_sit3_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.boy_kist1();
	this.instance_1.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.boy_head1();
	this.instance_2.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.boy_hand_t();
	this.instance_3.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 9
	this.instance_4 = new lib.boy_hand_b();
	this.instance_4.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 11
	this.instance_5 = new lib.boy_kist3();
	this.instance_5.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 2
	this.instance_6 = new lib.boy_body();
	this.instance_6.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 6
	this.instance_7 = new lib.boy_body_b();
	this.instance_7.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect];


(lib.b1_sit3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 16
	this.instance = new lib.bokal3();
	this.instance.setTransform(-7.8,138.1,0.313,0.313,0,-6.7,173.3,-35.5,6.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(48).to({_off:false},0).to({regY:6,scaleX:1,scaleY:1,y:138,alpha:1},4).to({skewX:-34.7,skewY:145.3,x:-107.8,y:133.1,alpha:0.012},5).to({_off:true},1).wait(7));

	// Слой 7
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:-0.1,skewX:90,skewY:-90,x:12.6,y:312.6},14).wait(7).to({regX:0,regY:-45.9,skewX:136.2,skewY:-43.8,x:13.9,y:312},8).wait(15).to({regX:-0.1,regY:-46,skewX:90,skewY:-90,x:12.6,y:312.6},10).wait(5).to({regX:0,skewX:32.8,skewY:-147.2,x:98.1,y:329.4},5).wait(1));

	// Слой 10
	this.instance_2 = new lib.boy_kist1();
	this.instance_2.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:12,regY:-43,skewX:111.2,skewY:-68.8,x:-87.6,y:306.6},14).wait(7).to({skewX:157.4,skewY:-22.6,x:-51.1,y:235.6},8).wait(15).to({skewX:111.2,skewY:-68.8,x:-87.6,y:306.6},10).wait(5).to({regX:12.1,regY:-43.1,skewX:37.3,skewY:-142.7,x:38.7,y:410.3},5).wait(1));

	// Слой 15
	this.instance_3 = new lib.bokal1();
	this.instance_3.setTransform(-135.8,231.3,1.201,1.201);
	this.instance_3._off = true;

	this.instance_4 = new lib.bokal22();
	this.instance_4.setTransform(-135.8,231.3,1.201,1.201);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({_off:false},0).to({_off:true},7).wait(23).to({_off:false},10).wait(5).to({_off:true},1).wait(5));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({_off:false},7).to({rotation:44.9,x:-56.2,y:172.2},8).wait(15).to({_off:true,rotation:0,x:-135.8,y:231.3},10).wait(11));

	// Слой 1
	this.instance_5 = new lib.boy_head1();
	this.instance_5.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.instance_6 = new lib.boy_head6();
	this.instance_6.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);
	this.instance_6._off = true;

	this.instance_7 = new lib.boy_head4();
	this.instance_7.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);
	this.instance_7._off = true;

	this.instance_8 = new lib.boy_head2();
	this.instance_8.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_5}]},14).to({state:[{t:this.instance_5}]},7).to({state:[{t:this.instance_6}]},8).to({state:[{t:this.instance_7}]},15).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},5).to({state:[{t:this.instance_8}]},5).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21).to({_off:true},8).wait(36));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21).to({_off:false},8).to({_off:true},15).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({_off:false},15).wait(15).to({_off:true},5).wait(1));

	// Слой 4
	this.instance_9 = new lib.boy_hand_t();
	this.instance_9.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regX:13.7,skewX:44.2,skewY:224.2,x:71.4,y:222},14).wait(45).to({regX:13.8,skewX:0,skewY:180,x:77.1,y:223.7},5).wait(1));

	// Слой 9
	this.instance_10 = new lib.boy_hand_b();
	this.instance_10.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(65));

	// Слой 11
	this.instance_11 = new lib.boy_kist3();
	this.instance_11.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(65));

	// Слой 2
	this.instance_12 = new lib.boy_body();
	this.instance_12.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(65));

	// Слой 6
	this.instance_13 = new lib.boy_body_b();
	this.instance_13.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(65));

	// Слой 5
	this.instance_14 = new lib.boy_hand_t();
	this.instance_14.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(65));

	// Слой 8
	this.instance_15 = new lib.boy_leg1();
	this.instance_15.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(65));

	// Слой 13
	this.instance_16 = new lib.boy_leg1();
	this.instance_16.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(65));

	// Слой 12
	this.instance_17 = new lib.boy_leg2();
	this.instance_17.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(65));

	// Слой 3
	this.instance_18 = new lib.boy_leg3();
	this.instance_18.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect, new cjs.Rectangle(-284,-91.7,414.3,915.6), new cjs.Rectangle(-284,-91.7,415,915.6), new cjs.Rectangle(-284,-91.7,415.6,915.6), new cjs.Rectangle(-284,-91.7,416,915.6), rect=new cjs.Rectangle(-284,-91.7,416.3,915.6), rect, new cjs.Rectangle(-284,-91.7,416.2,915.6), new cjs.Rectangle(-284,-91.7,415.9,915.6), new cjs.Rectangle(-284,-91.7,415.4,915.6), new cjs.Rectangle(-284,-91.7,414.8,915.6), new cjs.Rectangle(-284,-91.7,414,915.6), new cjs.Rectangle(-284,-91.7,413,915.6), new cjs.Rectangle(-284,-91.7,411.8,915.6), new cjs.Rectangle(-284,-91.7,410.6,915.6), rect=new cjs.Rectangle(-284,-91.7,410.5,915.6), rect, rect, rect, rect, rect, new cjs.Rectangle(-284,-91.7,410.6,915.6), rect=new cjs.Rectangle(-284,-91.7,410.5,915.6), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-284,-91.7,410.6,915.6), rect=new cjs.Rectangle(-284,-91.7,410.5,915.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-284,-91.7,410.6,915.6), rect=new cjs.Rectangle(-284,-91.7,410.5,915.6), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-284,-91.7,410.6,915.6), rect=new cjs.Rectangle(-284,-91.7,410.5,915.6), rect, rect, rect, new cjs.Rectangle(-284,-91.7,410.6,915.6), new cjs.Rectangle(-284,-91.7,413.8,915.6), new cjs.Rectangle(-284,-91.7,415.7,915.6), new cjs.Rectangle(-284,-91.7,416.3,915.6), new cjs.Rectangle(-284,-91.7,415.5,915.6), new cjs.Rectangle(-284,-91.7,418.6,915.6)];


(lib.b1_sit2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.boy_kist3();
	this.instance_2.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.boy_kist1();
	this.instance_3.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.boy_head1();
	this.instance_4.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.boy_body();
	this.instance_5.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.boy_body_b();
	this.instance_6.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 5
	this.instance_7 = new lib.boy_hand_t();
	this.instance_7.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect];


(lib.b1_sit1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(98.1,329.4,1,1,0,32.8,-147.2,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(-85.1,334.7,1,1,63.9,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.boy_kist3();
	this.instance_2.setTransform(-178.7,384.9,1,1,63.7,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.boy_kist1();
	this.instance_3.setTransform(38.7,410.3,1,1,0,37.3,-142.7,12.1,-43.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.boy_head3();
	this.instance_4.setTransform(7.5,155.8,1,1,0,0,0,5,112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.boy_body();
	this.instance_5.setTransform(2.7,377.7,1,1,0,0,0,-1.3,107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.boy_body_b();
	this.instance_6.setTransform(8,411.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 5
	this.instance_7 = new lib.boy_hand_t();
	this.instance_7.setTransform(-65,219.9,1,1,0,0,0,15,-46.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(77.1,223.7,1,1,0,0,180,13.8,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(53,420.6,1,1,48,0,0,-8.7,-71.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-15.3,422,1,1,56.6,0,0,-18.9,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(-30.2,523.8,1,1,7.9,0,0,-45.1,-136.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-106.9,526.5,1,1,0,0,0,17.5,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-284,-91.7,418.6,915.6);
p.frameBounds = [rect];


(lib.b1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.boy_hand_b();
	this.instance.setTransform(94,293.4,1,1,0,-4.4,175.6,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9
	this.instance_1 = new lib.boy_hand_b();
	this.instance_1.setTransform(-87.6,291.4,1,1,4.4,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.boy_kist3();
	this.instance_2.setTransform(-91.2,397.9,1,1,0,0,0,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.boy_kist3();
	this.instance_3.setTransform(95.8,393.9,1,1,0,0,180,12,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.boy_head1();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.boy_body();
	this.instance_5.setTransform(1.5,227);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.boy_body_b();
	this.instance_6.setTransform(5.5,367.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 5
	this.instance_7 = new lib.boy_hand_t();
	this.instance_7.setTransform(-82.5,222.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.boy_hand_t();
	this.instance_8.setTransform(88.4,227.9,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.boy_leg1();
	this.instance_9.setTransform(48.4,457.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.boy_leg1();
	this.instance_10.setTransform(-30.5,458.8,1,1,12.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.boy_leg2();
	this.instance_11.setTransform(105.4,650.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.boy_leg3();
	this.instance_12.setTransform(-48.8,649.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.7,-135,303.6,936.8);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.animation_wing_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.wing_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(49).to({rotation:30},10).to({rotation:-20},20).to({rotation:30},20).to({rotation:0},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-14,-110,180,140);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-15.5,-110.5,187.1,149.2), new cjs.Rectangle(-16.9,-110.8,193.2,157.5), new cjs.Rectangle(-18.5,-110.7,199.6,166.4), new cjs.Rectangle(-19.8,-110.4,204.7,173.8), new cjs.Rectangle(-21.2,-109.8,209.7,181.3), new cjs.Rectangle(-22.6,-108.8,214.3,188.6), new cjs.Rectangle(-23.7,-107.6,217.8,194.7), new cjs.Rectangle(-25,-106.1,221.4,201.1), new cjs.Rectangle(-26,-104.3,223.6,206), new cjs.Rectangle(-27.1,-102.2,225.9,211.3), new cjs.Rectangle(-26.2,-103.9,223.9,206.8), new cjs.Rectangle(-25.3,-105.5,221.9,202.5), new cjs.Rectangle(-24.4,-106.8,219.7,198.1), new cjs.Rectangle(-23.4,-108,216.9,193), new cjs.Rectangle(-22.3,-109,213.3,187.1), new cjs.Rectangle(-21.2,-109.8,209.7,181.3), new cjs.Rectangle(-20.1,-110.3,205.6,175.1), new cjs.Rectangle(-19,-110.6,201.5,169.1), new cjs.Rectangle(-17.8,-110.8,196.6,162.3), new cjs.Rectangle(-16.5,-110.7,191.5,155.2), new cjs.Rectangle(-15.1,-110.4,185.5,147.1), new cjs.Rectangle(-13.9,-109.9,180,140), new cjs.Rectangle(-18.4,-116.5,185.5,147.1), new cjs.Rectangle(-23.1,-123.5,191.1,154.6), new cjs.Rectangle(-27.8,-130.1,196.3,161.7), new cjs.Rectangle(-32.8,-137,201.5,169.1), new cjs.Rectangle(-37.4,-143.2,205.9,175.5), new cjs.Rectangle(-41.6,-148.6,209.7,181.2), new cjs.Rectangle(-46,-154.2,213.3,187.1), new cjs.Rectangle(-50.7,-160.1,217,193.2), new cjs.Rectangle(-46,-154.2,213.3,187.1), new cjs.Rectangle(-41.6,-148.6,209.7,181.3), new cjs.Rectangle(-37.4,-143.2,205.9,175.5), new cjs.Rectangle(-32.8,-137,201.5,169.1), new cjs.Rectangle(-27.8,-130.1,196.3,161.7), new cjs.Rectangle(-23.1,-123.5,191.1,154.6), new cjs.Rectangle(-18.4,-116.5,185.5,147.1), new cjs.Rectangle(-13.9,-109.9,180,140), new cjs.Rectangle(-15.2,-110.4,185.5,147.1), new cjs.Rectangle(-16.5,-110.8,191.5,155.2), new cjs.Rectangle(-17.8,-110.8,196.7,162.3), new cjs.Rectangle(-19,-110.6,201.5,169.1), new cjs.Rectangle(-20.1,-110.3,205.6,175.1), new cjs.Rectangle(-21.2,-109.8,209.7,181.3), new cjs.Rectangle(-22.3,-109,213.3,187.1), new cjs.Rectangle(-23.4,-108,216.9,193), new cjs.Rectangle(-24.4,-106.8,219.6,198.1), new cjs.Rectangle(-25.3,-105.5,221.9,202.5), new cjs.Rectangle(-26.2,-103.9,223.9,206.8), new cjs.Rectangle(-27.1,-102.2,225.9,211.3), new cjs.Rectangle(-26,-104.3,223.6,206), new cjs.Rectangle(-25,-106.1,221.4,201.1), new cjs.Rectangle(-23.7,-107.6,217.8,194.7), new cjs.Rectangle(-22.6,-108.8,214.3,188.6), new cjs.Rectangle(-21.2,-109.8,209.7,181.3), new cjs.Rectangle(-19.8,-110.4,204.7,173.8), new cjs.Rectangle(-18.5,-110.7,199.6,166.4), new cjs.Rectangle(-16.9,-110.8,193.2,157.5), new cjs.Rectangle(-15.5,-110.5,187.1,149.2), new cjs.Rectangle(-14,-110,180,140)];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// decor
	this.instance_2 = new lib.animation_wing_title_mc();
	this.instance_2.setTransform(-100,10,1,1,0,0,180);

	this.instance_3 = new lib.animation_wing_title_mc();
	this.instance_3.setTransform(100,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-266,-180,532,360);
p.frameBounds = [rect];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.anim17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_135 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(135).call(this.frame_135).wait(1));

	// Слой 12
	this.instance = new lib.lovemeter_l4();
	this.instance.setTransform(402.5,78.4,0.658,0.658);

	this.instance_1 = new lib.lovemeter_l5();
	this.instance_1.setTransform(402.5,78.4,0.658,0.658);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},108).wait(28));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},108).wait(28));

	// Слой 15
	this.instance_2 = new lib.box3();
	this.instance_2.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:333},14).wait(13).to({rotation:37.2,x:423,y:382},9).wait(100));

	// паук1
	this.instance_3 = new lib.spider2();
	this.instance_3.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:340.1},14).wait(22).to({x:358.1,y:291.8},15).to({x:473,y:354.8},13).wait(72));

	// паук2
	this.instance_4 = new lib.spider3();
	this.instance_4.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:304.4},14).wait(22).to({x:237.4,y:280.6},15).to({x:216.4,y:385.6},13).wait(72));

	// паук3
	this.instance_5 = new lib.spider1();
	this.instance_5.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:308.4},14).wait(22).to({x:276.4,y:210.2},15).to({rotation:-2.2,x:268.9,y:286.2},13).wait(72));

	// Слой 7
	this.instance_6 = new lib.box1();
	this.instance_6.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:334},14).wait(122));

	// Слой 6
	this.instance_7 = new lib.salt1();
	this.instance_7.setTransform(336.5,353);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(136));

	// Слой 2
	this.instance_8 = new lib.bokal1();
	this.instance_8.setTransform(522.5,350);

	this.instance_9 = new lib.bokal1();
	this.instance_9.setTransform(271.5,350);

	this.instance_10 = new lib.table_rest();
	this.instance_10.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(136));

	// парень
	this.instance_11 = new lib.b1_sit4();
	this.instance_11.setTransform(643,165.7,0.8,0.8);

	this.instance_12 = new lib.b1_sit2();
	this.instance_12.setTransform(643,165.7,0.8,0.8);
	this.instance_12._off = true;

	this.instance_13 = new lib.b1_sit5();
	this.instance_13.setTransform(643,165.7,0.8,0.8);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({_off:true},14).wait(43).to({_off:false},52).wait(27));
	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({_off:false},14).wait(13).to({_off:true},30).wait(79));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(27).to({_off:false},30).to({_off:true},52).wait(27));

	// девушка
	this.instance_14 = new lib.g1_sit3();
	this.instance_14.setTransform(145,434,1.087,1.087);

	this.instance_15 = new lib.g1_sit();
	this.instance_15.setTransform(145,434,1.087,1.087);
	this.instance_15._off = true;

	this.instance_16 = new lib.g1_sit4();
	this.instance_16.setTransform(145,434,1.087,1.087);
	this.instance_16._off = true;

	this.instance_17 = new lib.g1_standup();
	this.instance_17.setTransform(145,434,1.087,1.087);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({_off:true},14).wait(122));
	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:false},14).wait(13).to({_off:true},30).wait(79));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(27).to({_off:false},30).wait(40).to({_off:true},1).wait(38));
	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(97).to({_off:false},1).to({skewY:180,x:108,y:425},1).to({x:-298.8,alpha:0.012},10).to({_off:true},1).wait(26));

	// Слой 4
	this.instance_18 = new lib.pp22();
	this.instance_18.setTransform(682.5,513.5);

	this.instance_19 = new lib.chair();
	this.instance_19.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_20 = new lib.chair();
	this.instance_20.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(136));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(9.8,6.6,782.6,818.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-28.9,6.6,821.3,818.1), new cjs.Rectangle(-8,6.6,800.4,818.1), new cjs.Rectangle(-48.8,6.6,841.2,818.1), new cjs.Rectangle(-89.4,6.6,881.8,818.1), new cjs.Rectangle(-130.1,6.6,922.5,818.1), new cjs.Rectangle(-170.7,6.6,963.1,818.1), new cjs.Rectangle(-211.4,6.6,1003.8,818.1), new cjs.Rectangle(-252.1,6.6,1044.5,818.1), new cjs.Rectangle(-292.7,6.6,1085.1,818.1), new cjs.Rectangle(-333.4,6.6,1125.8,818.1), new cjs.Rectangle(-374,6.6,1166.4,818), new cjs.Rectangle(-414.8,6.6,1207.2,818.1), rect=new cjs.Rectangle(16.4,6.6,776,818.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_91 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(91).call(this.frame_91).wait(1));

	// Слой 12
	this.instance = new lib.lovemeter_l2();
	this.instance.setTransform(402.5,78.4,0.658,0.658);

	this.instance_1 = new lib.lovemeter_l3();
	this.instance_1.setTransform(402.5,78.4,0.658,0.658);
	this.instance_1._off = true;

	this.instance_2 = new lib.lovemeter_l4();
	this.instance_2.setTransform(402.5,78.4,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},70).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},20).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(70).to({_off:true},1).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70).to({_off:false},1).to({_off:true},20).wait(1));

	// Слой 6
	this.instance_3 = new lib.salt1();
	this.instance_3.setTransform(336.5,353);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(92));

	// Слой 15
	this.instance_4 = new lib.box3();
	this.instance_4.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(92));

	// паук1
	this.instance_5 = new lib.spider2();
	this.instance_5.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(92));

	// паук2
	this.instance_6 = new lib.spider3();
	this.instance_6.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(92));

	// паук3
	this.instance_7 = new lib.spider1();
	this.instance_7.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(92));

	// Слой 7
	this.instance_8 = new lib.box1();
	this.instance_8.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(92));

	// бокал парень
	this.instance_9 = new lib.bokal1();
	this.instance_9.setTransform(522.5,350);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({_off:true},14).wait(47).to({_off:false},0).wait(31));

	// бокал девушка
	this.instance_10 = new lib.bokal1();
	this.instance_10.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({_off:true},14).wait(47).to({_off:false},0).wait(31));

	// Слой 2
	this.instance_11 = new lib.table_rest();
	this.instance_11.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(92));

	// парень
	this.instance_12 = new lib.b1_sit3_0();
	this.instance_12.setTransform(643,165.7,0.8,0.8);

	this.instance_13 = new lib.b1_sit3();
	this.instance_13.setTransform(643,165.7,0.8,0.8);
	this.instance_13._off = true;

	this.instance_14 = new lib.b1_sit4();
	this.instance_14.setTransform(643,165.7,0.8,0.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12}]}).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},64).to({state:[{t:this.instance_14}]},1).wait(26));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1).to({_off:false},0).wait(64).to({_off:true},1).wait(26));

	// девушка
	this.instance_15 = new lib.g1_sit2_0();
	this.instance_15.setTransform(145,434,1.087,1.087);

	this.instance_16 = new lib.g1_sit2();
	this.instance_16.setTransform(145,433.9,1.087,1.087);
	this.instance_16._off = true;

	this.instance_17 = new lib.g1_sit3();
	this.instance_17.setTransform(145,434,1.087,1.087);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15}]}).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_16}]},64).to({state:[{t:this.instance_17}]},1).wait(26));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1).to({_off:false},0).to({y:434},64).to({_off:true},1).wait(26));

	// Слой 4
	this.instance_18 = new lib.pp22();
	this.instance_18.setTransform(682.5,513.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(92));

	// Слой 3
	this.instance_19 = new lib.chair();
	this.instance_19.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_20 = new lib.chair();
	this.instance_20.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19}]}).wait(92));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(9.8,6.6,782.6,818.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(9.9,6.6,782.5,818.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(9.8,6.6,782.6,818), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(9.8,6.6,782.6,818.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(336.5,353);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 15
	this.instance_1 = new lib.box3();
	this.instance_1.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 13
	this.instance_2 = new lib.spider2();
	this.instance_2.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.instance_3 = new lib.spider3();
	this.instance_3.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.instance_4 = new lib.spider1();
	this.instance_4.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(15));

	// Слой 7
	this.instance_5 = new lib.box1();
	this.instance_5.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(15));

	// Слой 5
	this.instance_6 = new lib.bokal1();
	this.instance_6.setTransform(522.5,350);

	this.instance_7 = new lib.bokal1();
	this.instance_7.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(15));

	// Слой 2
	this.instance_8 = new lib.table_rest();
	this.instance_8.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(15));

	// Слой 4
	this.instance_9 = new lib.pp1();
	this.instance_9.setTransform(442,181);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({x:676,y:520.5,alpha:1},14).wait(1));

	// Слой 3
	this.instance_10 = new lib.chair();
	this.instance_10.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_11 = new lib.chair();
	this.instance_11.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,129.5,776,471.6);
p.frameBounds = [rect, new cjs.Rectangle(16.4,153.7,776,447.3), new cjs.Rectangle(16.4,178,776,423.1), new cjs.Rectangle(16.4,202.2,776,398.8), rect=new cjs.Rectangle(16.4,218,776,383), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(306.5,242,1,1,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({y:242},2).to({y:244},2).to({rotation:0,x:459.5,y:238},18).to({rotation:105,x:485.5,y:246},5).to({y:248},2).to({y:246},2).to({y:248},2).to({y:246},2).to({y:248},2).to({y:246},2).to({y:248},2).to({y:246},2).to({y:248},2).to({y:246},2).to({y:248},2).to({y:246},2).to({y:248},2).to({scaleX:1,scaleY:1,rotation:0,skewX:104.8,skewY:105,y:247},1).to({scaleX:1,scaleY:1,rotation:105,skewX:0,skewY:0,y:246},1).to({y:248},2).to({rotation:0,x:459.5,y:238},6).to({x:336.5,y:353},10).wait(1));

	// Слой 15
	this.instance_1 = new lib.box3();
	this.instance_1.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// Слой 13
	this.instance_2 = new lib.spider2();
	this.instance_2.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.instance_3 = new lib.spider3();
	this.instance_3.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.instance_4 = new lib.spider1();
	this.instance_4.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(100));

	// Слой 7
	this.instance_5 = new lib.box1();
	this.instance_5.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

	// Слой 8
	this.instance_6 = new lib.salt2();
	this.instance_6.setTransform(279,287.4,0.296,0.296);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(2).to({_off:false},0).to({x:269,y:318.4,alpha:0.012},26).to({_off:true},1).wait(26).to({_off:false,x:516.9,y:287.4,alpha:1},0).to({y:317.4,alpha:0.012},25).to({_off:true},1).wait(19));

	// Слой 5
	this.instance_7 = new lib.bokal1();
	this.instance_7.setTransform(522.5,350);

	this.instance_8 = new lib.bokal1();
	this.instance_8.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(100));

	// Слой 9
	this.instance_9 = new lib.salt3();
	this.instance_9.setTransform(270.3,331.3,0.3,0.3);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(9).to({_off:false},0).to({y:321.3},6).to({y:331.3},11).to({_off:true},1).wait(37).to({_off:false,x:521.3},0).to({y:321.3},6).to({y:331.3},11).to({_off:true},1).wait(18));

	// Слой 2
	this.instance_10 = new lib.table_rest();
	this.instance_10.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(100));

	// Слой 3
	this.instance_11 = new lib.chair();
	this.instance_11.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_12 = new lib.chair();
	this.instance_12.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,211.1,776,389.9);
p.frameBounds = [rect, new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,211.1,776,389.9), new cjs.Rectangle(16.4,212.2,776,388.8), new cjs.Rectangle(16.4,213.1,776,387.9), new cjs.Rectangle(16.4,215.1,776,385.9), new cjs.Rectangle(16.4,217.5,776,383.5), rect=new cjs.Rectangle(16.4,218,776,383), rect, rect, rect, new cjs.Rectangle(16.4,215.8,776,385.3), new cjs.Rectangle(16.4,212.9,776,388.2), new cjs.Rectangle(16.4,210.3,776,390.7), new cjs.Rectangle(16.4,208.2,776,392.9), new cjs.Rectangle(16.4,206.4,776,394.7), new cjs.Rectangle(16.4,205.2,776,395.9), new cjs.Rectangle(16.4,204.4,776,396.6), new cjs.Rectangle(16.4,204.1,776,397), new cjs.Rectangle(16.4,204.3,776,396.7), new cjs.Rectangle(16.4,204.9,776,396.1), new cjs.Rectangle(16.4,206.1,776,395), new cjs.Rectangle(16.4,207.5,776,393.5), new cjs.Rectangle(16.4,204.7,776,396.3), new cjs.Rectangle(16.4,206.6,776,394.5), new cjs.Rectangle(16.4,213.1,776,388), rect=new cjs.Rectangle(16.4,218,776,383), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(16.4,217.4,776,383.7), new cjs.Rectangle(16.4,210.2,776,390.9), new cjs.Rectangle(16.4,205.9,776,395.1), new cjs.Rectangle(16.4,205.1,776,395.9), new cjs.Rectangle(16.4,207.5,776,393.5), rect=new cjs.Rectangle(16.4,218,776,383), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(332.5,357);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-120,x:306.5,y:242},9).wait(1));

	// Слой 15
	this.instance_1 = new lib.box3();
	this.instance_1.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 13
	this.instance_2 = new lib.spider2();
	this.instance_2.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.instance_3 = new lib.spider3();
	this.instance_3.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.instance_4 = new lib.spider1();
	this.instance_4.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 7
	this.instance_5 = new lib.box1();
	this.instance_5.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 5
	this.instance_6 = new lib.bokal1();
	this.instance_6.setTransform(522.5,350);

	this.instance_7 = new lib.bokal1();
	this.instance_7.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.table_rest();
	this.instance_8.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 3
	this.instance_9 = new lib.chair();
	this.instance_9.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_10 = new lib.chair();
	this.instance_10.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,218,776,383);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(16.4,211.1,776,389.9)];


(lib.anim6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(332.5,357);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(60));

	// Слой 15
	this.instance_1 = new lib.box3();
	this.instance_1.setTransform(465,376.8,1,1,-60);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54).to({_off:false},0).to({rotation:0,x:418,y:385,alpha:1},4).wait(2));

	// Слой 12
	this.instance_2 = new lib.box2();
	this.instance_2.setTransform(488,388);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(52).to({rotation:60,x:444.2,y:370,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 10
	this.instance_3 = new lib.banka2();
	this.instance_3.setTransform(127.5,159.9,0.674,0.674);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:291.7,y:173.9,alpha:1},12).to({rotation:-45,x:263.7,y:113.9},8).to({x:174.7,y:59.9,alpha:0.012},8).to({_off:true},1).wait(31));

	// Слой 8
	this.instance_4 = new lib.banka1();
	this.instance_4.setTransform(127.5,222.6,0.674,0.674);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:291.7,y:236.6,alpha:1},12).to({rotation:96.3,x:287.8,y:223.5},8).to({rotation:156.3,x:346.8,y:183.5},8).wait(10).to({rotation:51.3,x:191.9,y:147.5,alpha:0.012},15).wait(7));

	// Слой 13
	this.instance_5 = new lib.spider2();
	this.instance_5.setTransform(116.1,255.9,0.498,0.498,-15);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:280.3,y:269.9,alpha:1},12).to({rotation:10.5,x:298.1,y:242.6},4).to({rotation:36.3,x:315.9,y:215.4},4).to({rotation:51.3,x:379.1,y:242.8},8).to({rotation:6.3,x:425.1,y:396.8},10).to({rotation:6.3},1).wait(21));

	// Слой 14
	this.instance_6 = new lib.spider3();
	this.instance_6.setTransform(129.9,259,0.639,0.639);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:294.1,y:273,alpha:1},12).to({rotation:36.3,x:274.6,y:227.9},8).to({x:336.4,y:174.3},8).to({rotation:-8.7,x:389.3,y:393.6},10).to({rotation:-8.7},1).wait(21));

	// Слой 9
	this.instance_7 = new lib.spider1();
	this.instance_7.setTransform(144.5,255.9,0.628,0.628,15);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:308.7,y:269.9,alpha:1},12).to({x:287.8,y:236.9},4).to({rotation:21.3,x:294.8,y:212.7},4).to({rotation:36.3,x:378.9,y:220.2},8).to({rotation:-8.7,x:393.3,y:372.2},10).to({rotation:-8.7},1).wait(21));

	// Слой 7
	this.instance_8 = new lib.box1();
	this.instance_8.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(60));

	// Слой 5
	this.instance_9 = new lib.bokal1();
	this.instance_9.setTransform(522.5,350);

	this.instance_10 = new lib.bokal1();
	this.instance_10.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(60));

	// Слой 2
	this.instance_11 = new lib.table_rest();
	this.instance_11.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(60));

	// Слой 3
	this.instance_12 = new lib.chair();
	this.instance_12.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_13 = new lib.chair();
	this.instance_13.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,149.8,776,451.3);
p.frameBounds = [rect, new cjs.Rectangle(16.4,150.8,776,450.2), new cjs.Rectangle(16.4,152,776,449), new cjs.Rectangle(16.4,153.2,776,447.9), new cjs.Rectangle(16.4,154.3,776,446.7), new cjs.Rectangle(16.4,155.5,776,445.5), new cjs.Rectangle(16.4,156.7,776,444.4), new cjs.Rectangle(16.4,157.8,776,443.2), new cjs.Rectangle(16.4,159,776,442), new cjs.Rectangle(16.4,160.2,776,440.9), new cjs.Rectangle(16.4,161.3,776,439.7), new cjs.Rectangle(16.4,162.5,776,438.5), new cjs.Rectangle(16.4,163.8,776,437.3), new cjs.Rectangle(16.4,152.3,776,448.7), new cjs.Rectangle(16.4,141.1,776,460), new cjs.Rectangle(16.4,129.9,776,471.2), new cjs.Rectangle(16.4,118.9,776,482.1), new cjs.Rectangle(16.4,108.2,776,492.9), new cjs.Rectangle(16.4,97.6,776,503.4), new cjs.Rectangle(16.4,87.4,776,513.6), new cjs.Rectangle(16.4,77.6,776,523.4), new cjs.Rectangle(16.4,70.9,776,530.2), new cjs.Rectangle(16.4,64.1,776,536.9), new cjs.Rectangle(16.4,57.4,776,543.7), new cjs.Rectangle(16.4,50.6,776,550.4), new cjs.Rectangle(16.4,43.9,776,557.2), new cjs.Rectangle(16.4,37.1,776,563.9), new cjs.Rectangle(16.4,30.4,776,570.7), new cjs.Rectangle(16.4,23.6,776,577.4), rect=new cjs.Rectangle(16.4,110.9,776,490.2), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(16.4,110.8,776,490.3), new cjs.Rectangle(16.4,107.4,776,493.6), new cjs.Rectangle(16.4,105.1,776,495.9), new cjs.Rectangle(16.4,103.9,776,497.2), new cjs.Rectangle(16.4,103.6,776,497.4), new cjs.Rectangle(16.4,104.5,776,496.5), new cjs.Rectangle(16.4,106.4,776,494.6), new cjs.Rectangle(16.4,109.2,776,491.8), new cjs.Rectangle(16.4,112.8,776,488.2), new cjs.Rectangle(16.4,117.2,776,483.8), new cjs.Rectangle(16.4,114.5,776,486.5), new cjs.Rectangle(16.4,105.3,776,495.7), new cjs.Rectangle(16.4,96.9,776,504.2), new cjs.Rectangle(16.4,89.3,776,511.8), new cjs.Rectangle(16.4,82.7,776,518.4), rect=new cjs.Rectangle(16.4,77,776,524), rect, rect, rect, rect, rect, rect];


(lib.anim4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(332.5,357);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 12
	this.instance_1 = new lib.box2();
	this.instance_1.setTransform(488,388);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 8
	this.instance_2 = new lib.candy();
	this.instance_2.setTransform(412.5,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:370.5,y:335,alpha:0.012},13).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_3 = new lib.box1();
	this.instance_3.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 5
	this.instance_4 = new lib.bokal1();
	this.instance_4.setTransform(522.5,350);

	this.instance_5 = new lib.bokal1();
	this.instance_5.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(15));

	// Слой 2
	this.instance_6 = new lib.table_rest();
	this.instance_6.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(15));

	// Слой 3
	this.instance_7 = new lib.chair();
	this.instance_7.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_8 = new lib.chair();
	this.instance_8.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,218,776,383);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 6
	this.instance = new lib.salt1();
	this.instance.setTransform(332.5,357);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 12
	this.instance_1 = new lib.box2();
	this.instance_1.setTransform(488,388);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({alpha:1},4).wait(1));

	// Слой 9
	this.instance_2 = new lib.box3();
	this.instance_2.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:52,x:493,y:374},10).to({rotation:-53,alpha:0.012},4).wait(1));

	// Слой 8
	this.instance_3 = new lib.candy();
	this.instance_3.setTransform(412.5,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 7
	this.instance_4 = new lib.box1();
	this.instance_4.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15));

	// Слой 5
	this.instance_5 = new lib.bokal1();
	this.instance_5.setTransform(522.5,350);

	this.instance_6 = new lib.bokal1();
	this.instance_6.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(15));

	// Слой 2
	this.instance_7 = new lib.table_rest();
	this.instance_7.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

	// Слой 3
	this.instance_8 = new lib.chair();
	this.instance_8.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_9 = new lib.chair();
	this.instance_9.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,218,776,383);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,300.1,0.5,0.5,0,0,0,0.1,0.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:600,y:300,alpha:1},10).wait(9).to({scaleX:0.5,scaleY:0.5,alpha:0.012},11).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:0},18).wait(9).to({x:-1000},30).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0},18).wait(9).to({x:1000},30).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.body_little_heart_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_little_heart_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.little_heart_1_img();
	this.instance_1.setTransform(-45,-150);

	this.instance_2 = new lib.little_heart_2_img();
	this.instance_2.setTransform(-45,-150);

	this.instance_3 = new lib.little_heart_3_img();
	this.instance_3.setTransform(-45,-150);

	this.instance_4 = new lib.little_heart_4_img();
	this.instance_4.setTransform(-45,-150);

	this.instance_5 = new lib.little_heart_5_img();
	this.instance_5.setTransform(-45,-150);

	this.instance_6 = new lib.little_heart_6_img();
	this.instance_6.setTransform(-45,-150);

	this.instance_7 = new lib.little_heart_7_img();
	this.instance_7.setTransform(-45,-150);

	this.instance_8 = new lib.little_heart_8_img();
	this.instance_8.setTransform(-45,-150);

	this.instance_9 = new lib.body_little_heart_2_mc();
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},54).to({state:[{t:this.instance}]},13).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},4).to({state:[{t:this.instance_3}]},4).to({state:[{t:this.instance_4}]},4).to({state:[{t:this.instance_5}]},4).to({state:[{t:this.instance_6}]},4).to({state:[{t:this.instance_7}]},4).to({state:[{t:this.instance_8}]},4).to({state:[{t:this.instance_9}]},3).to({state:[{t:this.instance_9}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(54).to({alpha:1},13).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(99).to({_off:false},0).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-150,90,300);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.big_bang_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star
	this.instance = new lib.big_bang_0_mc();
	this.instance.setTransform(600,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// container
	this.container_mc = new lib.big_bang_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.container_mc).wait(1));

	// area
	this.area_mc = new lib.big_bang_3_mc();
	this.area_mc.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.area_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-54,1200,654);
p.frameBounds = [rect];


(lib.big_bang_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		this.body_mc.gotoAndStop(0);
		/*
		
		*/
		var _area_mc = this.body_mc.area_mc;
		_area_mc.gotoAndStop(0);
		var _areaBounds_rect = _area_mc.getBounds();
		/*
		
		*/
		var _particle_mc = new lib.big_bang_0_mc();
		_particle_mc.gotoAndStop(0);
		var _particleBounds_rect = _particle_mc.getBounds();
		/*
		переменные
		*/
		var _speed_num = 2;
		var _acceleration_num = 0.25;
		var _scaleAcceleration_num = 0.02;
		var _alphaAcceleration_num = 0.02;
		var _starsArray_arr = new Array();	
		var _starsTotal_num = 80;
		var _starsCurrent_num = 0;
		var _containerX_num = _areaBounds_rect.x;
		var _containerY_num = _areaBounds_rect.y;
		var _containerWidth_num = _areaBounds_rect.width;
		var _containerHeight_num = _areaBounds_rect.height;
		var _startX_num = _containerWidth_num / 2 + _containerX_num;
		var _startY_num = _containerHeight_num / 2 + _containerY_num;
		var _particleWidth_num = _particleBounds_rect.width;
		var _particleHeight_num = _particleBounds_rect.height;
		/*
		
		*/
		var _container_mc = this.body_mc.container_mc;
		_container_mc.gotoAndStop(0);
		_container_mc.x = _containerX_num;
		_container_mc.y = _containerY_num;
		_container_mc.addEventListener("tick", _onTickContainerFunc, false);
		/*
		
		*/
		var _interval_id = setInterval(_addStarsFunc, 50);
		function _addStarsFunc(event)
		{
			try
			{
				/*
				
				*/
				var particle_mc = new lib.big_bang_0_mc();
				_container_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				/*
				
				*/
				_setDefaultPropertiesFunc(particle_mc);
				/*
				
				*/
				particle_mc.alpha = 0;
				particle_mc.scaleX = 0.5;
				particle_mc.scaleY = 0.5;
				particle_mc.x = _startX_num;
				particle_mc.y = _startY_num;
				/*
				
				*/
				_starsArray_arr.push(particle_mc);
				/*
				
				*/
				_starsCurrent_num++;
				if (_starsCurrent_num >= _starsTotal_num)
				{
					if(_interval_id != null)
					{
						clearInterval(_interval_id);
					}
				}
			}
			catch(event)
			{
				if(_interval_id != null)
				{
					clearInterval(_interval_id);
				}
			}
			finally
			{
				
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickContainerFunc(event)
		{
			try
			{
				/*
				
				*/
				var particle_mc;
				var l = _starsArray_arr.length;
				var i;
				/*
				
				*/
				for(i = 0; i < l; i++)
				{
					/*
					
					*/
					particle_mc = _starsArray_arr[i];
					/*
					
					*/
					_addSpeedFunc(particle_mc);
					/*
					
					*/
					particle_mc.x += particle_mc.vx;
					particle_mc.y += particle_mc.vy;
					/*
					
					*/
					if (particle_mc.alpha < 1)
					{
						particle_mc.alpha += _alphaAcceleration_num;
					}
					/*
					
					*/
					if (particle_mc.scaleX < 1)
					{
						particle_mc.scaleX += _scaleAcceleration_num;
					}
					if (particle_mc.scaleY < 1)
					{
						particle_mc.scaleY += _scaleAcceleration_num;
					}
					/*
					
					*/
					if ((particle_mc.x >= _containerWidth_num - _particleWidth_num + _containerX_num) || (particle_mc.x <= _containerX_num) || (particle_mc.y >= _containerHeight_num - _particleHeight_num + _containerY_num) || (particle_mc.y <= _containerY_num))
					{
						particle_mc.x = _startX_num;
						particle_mc.y = _startY_num;
						_setDefaultPropertiesFunc(particle_mc);
					}
				}
			}
			catch(event)
			{
				_container_mc.removeEventListener("tick", _onTickContainerFunc, false);
			}
			finally
			{
				
			}
		}
		/*
		
		*/
		function _setDefaultPropertiesFunc(target_mc)
		{
			target_mc.alpha = 0;
			target_mc.scaleX = .5;
			target_mc.scaleY = .5;
			var angle_num = Math.round(Math.random() * 360);
			target_mc.angle = angle_num;
			target_mc.vx = Math.cos(angle_num) * _speed_num;
			target_mc.vy = Math.sin(angle_num) * _speed_num;
			target_mc.speed = _speed_num;
		}
		/*
		
		*/
		function _addSpeedFunc(target_mc)
		{
			target_mc.speed += _acceleration_num;
			target_mc.vx = Math.cos(target_mc.angle) * (target_mc.speed);
			target_mc.vy = Math.sin(target_mc.angle) * (target_mc.speed);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.big_bang_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-54,1200,654);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.flipping_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.flipping_2_mc();
	this.instance.setTransform(40,0);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({alpha:1},10).wait(30).to({alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.flipping_2_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({alpha:1},10).wait(30).to({alpha:0.012},10).wait(11));

	// animation
	this.instance_2 = new lib.flipping_2_mc();
	this.instance_2.setTransform(-40,0);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({alpha:1},10).wait(30).to({alpha:0.012},10).wait(21));

	// bg
	this.instance_3 = new lib.flipping_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-90,260,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.flipping_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.flipping_mc();
	this.instance.setTransform(0,0,0.846,0.846);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsfMgIAA4/IY/AAIAAY/g");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.shape},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-109.9,-76.1,219.9,152.3);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-109.9,-80,219.9,160)];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.tights_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socks_5();
	this.instance.setTransform(-1.6,103.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqzrBIBJj8IEalQIDOgCIE3FdMAH/AgKIxYC4g");
	this.shape.setTransform(24.2,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.1,-4.6,145.3,293);
p.frameBounds = [rect];


(lib.tights_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socks_4();
	this.instance.setTransform(-2.1,103.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArTroIECoeIFugPIDJEaMAJuAjEIx/BNg");
	this.shape.setTransform(24.8,125.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.6,-4.4,147.4,292.8);
p.frameBounds = [rect];


(lib.tights_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socks_3();
	this.instance.setTransform(-2,101.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlNPxIgi7aIDikTICggBIETHKIBKRuIjUHDg");
	this.shape.setTransform(4.8,97.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51,-4.3,98,204.6);
p.frameBounds = [rect];


(lib.tights_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socks_2();
	this.instance.setTransform(-2.4,103.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArNsRIDen0IIqgIMAKTAnPIyKBMg");
	this.shape.setTransform(26.4,126.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.4,-2.6,145.3,284.6);
p.frameBounds = [rect];


(lib.tights_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socks_1();
	this.instance.setTransform(-2,101.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkcQNIhk8IID2kuIDLgBIDbFdIBlUbIjiHdg");
	this.shape.setTransform(5.2,100.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51,-5.9,98,213.6);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.prev_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_3_mc();
	this.instance.setTransform(2,0,0.75,0.75,0,0,180,-2.6,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-190.5,352.5,381.1);
p.frameBounds = [rect];


(lib.prev_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(131.3,0,0.875,0.875,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-222.2,411.3,444.5);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

	// animation
	this.waves_mc = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.waves_mc).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_3_mc();
	this.instance.setTransform(-1.2,-1,0.875,0.875,0,0,0,-1.4,-1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.2,-222.2,411.2,444.5);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(-131.2,0,0.875,0.875,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.2,-222.2,411.2,444.5);
p.frameBounds = [rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(100,55,0.75,0.75);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_3_img();
	this.instance_1.setTransform(-190,-170);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-190,-170);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A0xNpIn1t6IBSzUIR4lWIOvgHIOBD/IJTJSIksVEIu4MfIr9DRg");
	this.shape.setTransform(4.8,-6.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect, rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(100,55,0.75,0.75);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_2_img();
	this.instance_1.setTransform(-190,-170);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-190,-170);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A0xN8IotupIA7yZITtmIIMXAAIQbEYIJjJEIlQUpIrWLSIusFGg");
	this.shape.setTransform(3.8,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,382.6,340);
p.frameBounds = [rect, rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(100,55,0.75,0.75);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_1_img();
	this.instance_1.setTransform(-190,-170);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-190,-170);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A0APxIpAuRIAUz8Idyn3ISxFuIJKIXIlRXcI4jPGg");
	this.shape.setTransform(5.3,-10.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-179.2,381.2,349.3);
p.frameBounds = [rect, rect, rect];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.hero_1 = new lib.hero();
	this.hero_1.setTransform(465.7,313.1,0.503,0.503,0,0,0,369.2,554.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1).to({scaleX:0.71,scaleY:0.71,x:483.6,y:396.2},0).wait(1).to({x:406.6},0).wait(1).to({scaleX:0.5,scaleY:0.5,x:402.7,y:299.1},0).wait(1).to({scaleX:0.71,scaleY:0.71,x:406.6,y:396.2},0).wait(1));

	// hero
	this.instance = new lib.unfortunate_couple_mc();
	this.instance.setTransform(160,297);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:true},1).wait(3));

	// bg
	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_4_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},3).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,604.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,809.9), rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,0,1200,809.9)];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(100.1,-699,1,1,0,0,0,0.1,1);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-100,-700);

	this.set_4 = new lib.set_0_mc();
	this.set_4.setTransform(0,-700);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_4},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-241.2,-922.2,482.5,1089.7);
p.frameBounds = [rect];


(lib.dress_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dress_5();
	this.instance.setTransform(0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmGOrImpvGIDmr1IJPi0IKTCtICXH/Ij9Tdg");
	this.shape.setTransform(-1.3,90.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.9,-6.3,163.4,193.2);
p.frameBounds = [rect];


(lib.dress_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dress_4();
	this.instance.setTransform(0.2,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aooh7IG3oEIEGgCIGUINIknLgImdAWg");
	this.shape.setTransform(-1,59.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.3,-5.1,125.8,204.4);
p.frameBounds = [rect];


(lib.dress_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dress_3();
	this.instance.setTransform(-0.2,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsPA2IKduPIEZgFIJpKeIk8NvIsDCwg");
	this.shape.setTransform(-1.3,81.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-144.1,-4.4,265.2,363.2);
p.frameBounds = [rect];


(lib.dress_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dress_2();
	this.instance.setTransform(0.3,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ar2BtIKftyIC+gBIKQKTIlpNbIk4Afg");
	this.shape.setTransform(-0.3,72.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.5,-4.8,164,339);
p.frameBounds = [rect];


(lib.dress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dress_1();
	this.instance.setTransform(0,90.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AiUKDIlYtpIF+mbIC3gBIGkFMIkZO5g");
	this.shape.setTransform(5.9,57.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-107.2,-7.1,243.5,264.3);
p.frameBounds = [rect];


(lib.closet_for_make_up = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(216,-156);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(216,-156);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(216,-156);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_1}]},1).wait(1));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(120,15);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(0,60);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(-120,15);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(130,-120);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(0,-80);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-130,-120);

	this.lips_6 = new lib.lips_6_mc();
	this.lips_6.setTransform(70,30);

	this.lips_5 = new lib.lips_5_mc();
	this.lips_5.setTransform(-140,-100);

	this.lips_4 = new lib.lips_4_mc();
	this.lips_4.setTransform(140,-100);

	this.lips_3 = new lib.lips_3_mc();
	this.lips_3.setTransform(0,-70);

	this.lips_2 = new lib.lips_2_mc();
	this.lips_2.setTransform(-70,30);

	this.shadows_6 = new lib.shadows_6_mc();
	this.shadows_6.setTransform(-70,60);

	this.shadows_5 = new lib.shadows_5_mc();
	this.shadows_5.setTransform(70,60);

	this.shadows_4 = new lib.shadows_4_mc();
	this.shadows_4.setTransform(120,-120);

	this.shadows_3 = new lib.shadows_3_mc();
	this.shadows_3.setTransform(-120,-120);

	this.shadows_2 = new lib.shadows_2_mc();
	this.shadows_2.setTransform(0,-40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).to({state:[{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-176,421,286);
p.frameBounds = [rect, new cjs.Rectangle(-170,-190,406,310), new cjs.Rectangle(-180,-176,416,276)];


(lib.closet_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.tights_0 = new lib.tights_0_mc();
	this.tights_0.setTransform(185,-175);

	this.bag_0 = new lib.bag_0_mc();
	this.bag_0.setTransform(136,-164);

	this.scarf_0 = new lib.scarf_0_mc();
	this.scarf_0.setTransform(185,-175);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-128,-127);

	this.jewelry_0 = new lib.jewelry_0_mc();
	this.jewelry_0.setTransform(50,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.tights_0}]},3).to({state:[{t:this.bag_0}]},1).to({state:[{t:this.jewelry_0},{t:this.glasses_0},{t:this.scarf_0}]},1).wait(1));

	// options
	this.top_3 = new lib.top_3_mc();
	this.top_3.setTransform(150,-175);

	this.shoes_5 = new lib.shoes_5_mc();
	this.shoes_5.setTransform(-135,140);

	this.shoes_3 = new lib.shoes_3_mc();
	this.shoes_3.setTransform(-40,110);

	this.shoes_2 = new lib.shoes_2_mc();
	this.shoes_2.setTransform(45,140);

	this.top_5 = new lib.top_5_mc();
	this.top_5.setTransform(80,-165);

	this.top_4 = new lib.top_4_mc();
	this.top_4.setTransform(10,-155);

	this.top_2 = new lib.top_2_mc();
	this.top_2.setTransform(-60,-145);

	this.top_1 = new lib.top_1_mc();
	this.top_1.setTransform(-130,-135);

	this.bottom_5 = new lib.bottom_5_mc();
	this.bottom_5.setTransform(150,-175);

	this.bottom_4 = new lib.bottom_4_mc();
	this.bottom_4.setTransform(80,-165);

	this.bottom_3 = new lib.bottom_3_mc();
	this.bottom_3.setTransform(10,-155);

	this.bottom_2 = new lib.bottom_2_mc();
	this.bottom_2.setTransform(-60,-142.6,1,1,0,0,0,0,2.4);

	this.bottom_1 = new lib.bottom_1_mc();
	this.bottom_1.setTransform(-130,-135);

	this.dress_5 = new lib.dress_5_mc();
	this.dress_5.setTransform(150,-175);

	this.dress_3 = new lib.dress_3_mc();
	this.dress_3.setTransform(80,-165);

	this.dress_4 = new lib.dress_4_mc();
	this.dress_4.setTransform(10,-155);

	this.dress_2 = new lib.dress_2_mc();
	this.dress_2.setTransform(-60,-145);

	this.dress_1 = new lib.dress_1_mc();
	this.dress_1.setTransform(-130,-135);

	this.tights_5 = new lib.tights_5_mc();
	this.tights_5.setTransform(150,-175);

	this.tights_3 = new lib.tights_3_mc();
	this.tights_3.setTransform(80,-165);

	this.tights_4 = new lib.tights_4_mc();
	this.tights_4.setTransform(10,-155);

	this.tights_1 = new lib.tights_1_mc();
	this.tights_1.setTransform(-60,-145);

	this.tights_2 = new lib.tights_2_mc();
	this.tights_2.setTransform(-130,-135);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(45,135);

	this.shoes_4 = new lib.shoes_4_mc();
	this.shoes_4.setTransform(-40,130);

	this.bag_2 = new lib.bag_2_mc();
	this.bag_2.setTransform(90,-80);

	this.bag_1 = new lib.bag_1_mc();
	this.bag_1.setTransform(-40,-80);

	this.jewelry_1 = new lib.jewelry_1_mc();
	this.jewelry_1.setTransform(-14,58);

	this.scarf_1 = new lib.scarf_1_mc();
	this.scarf_1.setTransform(120,-124);

	this.glasses_2 = new lib.glasses_2_mc();
	this.glasses_2.setTransform(8,-102);

	this.glasses_1 = new lib.glasses_1_mc();
	this.glasses_1.setTransform(-70,-89);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.top_1},{t:this.top_2},{t:this.top_4},{t:this.top_5},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_5},{t:this.top_3}]}).to({state:[{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.bottom_4},{t:this.bottom_5}]},1).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_4},{t:this.dress_3},{t:this.dress_5}]},1).to({state:[{t:this.tights_2},{t:this.tights_1},{t:this.tights_4},{t:this.tights_3},{t:this.tights_5}]},1).to({state:[{t:this.bag_1},{t:this.bag_2},{t:this.shoes_4},{t:this.shoes_1}]},1).to({state:[{t:this.glasses_1},{t:this.glasses_2},{t:this.scarf_1},{t:this.jewelry_1}]},1).wait(1));

	// decor
	this.instance = new lib.polka2_mc();
	this.instance.setTransform(0,148);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228.8,-182.9,442.6,373);
p.frameBounds = [rect, new cjs.Rectangle(-204.8,-181.3,447.9,353.8), new cjs.Rectangle(-237.2,-181.3,467.7,375.1), new cjs.Rectangle(-175.4,-195,425.6,342), new cjs.Rectangle(-117.2,-184,273.3,369), new cjs.Rectangle(-148,-195,353,391)];


(lib.check_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect];


(lib.cartoons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_1_mc = new lib.cartoon_1_mc();
	this.body_1_mc.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.body_2_mc = new lib.cartoon_2_mc();
	this.body_2_mc.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.body_3_mc = new lib.cartoon_3_mc();
	this.body_3_mc.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.body_1_mc}]}).to({state:[{t:this.body_2_mc}]},1).to({state:[{t:this.body_3_mc}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,66.9,278,471);
p.frameBounds = [rect, new cjs.Rectangle(-4.5,66.9,603.5,810), new cjs.Rectangle(-4.5,24,1041,515.9)];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228.8,-182.9,442.6,373);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_for_make_up();
	this.hero_1.setTransform(1,-25.2,1,1,0,0,0,1,-25.2);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-176,421,286);
p.frameBounds = [rect];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_143 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(143).call(this.frame_143).wait(1));

	// Слой 14
	this.instance = new lib.flipping_mc();
	this.instance.setTransform(400,300,0.846,0.846);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({alpha:0.012},13).wait(130));

	// Слой 12
	this.instance_1 = new lib.lovemeter();
	this.instance_1.setTransform(402.5,78.4,0.658,0.658);
	this.instance_1.alpha = 0.012;

	this.instance_2 = new lib.lovemeter_l1();
	this.instance_2.setTransform(402.5,78.4,0.658,0.658);
	this.instance_2._off = true;

	this.instance_3 = new lib.lovemeter_l2();
	this.instance_3.setTransform(402.5,78.4,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_1}]},24).to({state:[{t:this.instance_1}]},92).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},26).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},24).wait(92).to({_off:true},1).wait(27));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(116).to({_off:false},1).to({_off:true},26).wait(1));

	// Слой 6
	this.instance_4 = new lib.salt1();
	this.instance_4.setTransform(336.5,353);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(144));

	// Слой 15
	this.instance_5 = new lib.box3();
	this.instance_5.setTransform(418,385);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(144));

	// Слой 13
	this.instance_6 = new lib.spider2();
	this.instance_6.setTransform(425.1,396.8,0.498,0.498,6.3);

	this.instance_7 = new lib.spider3();
	this.instance_7.setTransform(389.3,393.6,0.639,0.639,-8.7);

	this.instance_8 = new lib.spider1();
	this.instance_8.setTransform(393.3,372.2,0.628,0.628,-8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(144));

	// Слой 7
	this.instance_9 = new lib.box1();
	this.instance_9.setTransform(419,395);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(144));

	// Слой 5
	this.instance_10 = new lib.bokal1();
	this.instance_10.setTransform(522.5,350);

	this.instance_11 = new lib.bokal1();
	this.instance_11.setTransform(271.5,350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(144));

	// Слой 2
	this.instance_12 = new lib.table_rest();
	this.instance_12.setTransform(400.8,409);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(144));

	// Слой 9
	this.instance_13 = new lib.b1();
	this.instance_13.setTransform(1056.9,165.7,0.8,0.8);
	this.instance_13.alpha = 0.012;

	this.instance_14 = new lib.b1_sitdown();
	this.instance_14.setTransform(643,165.7,0.8,0.8);
	this.instance_14._off = true;

	this.instance_15 = new lib.b1_sit1();
	this.instance_15.setTransform(643,165.7,0.8,0.8);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({x:643,alpha:1},38).wait(26).to({_off:true},1).wait(79));
	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(64).to({_off:false},1).wait(14).to({_off:true},1).wait(64));
	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(79).to({_off:false},1).wait(64));

	// Слой 8
	this.instance_16 = new lib.g1();
	this.instance_16.setTransform(-256.9,434,1.087,1.087);
	this.instance_16.alpha = 0.012;

	this.instance_17 = new lib.g1_sitdown();
	this.instance_17.setTransform(145,434,1.087,1.087);
	this.instance_17._off = true;

	this.instance_18 = new lib.g1_sit();
	this.instance_18.setTransform(145,434,1.087,1.087);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({x:145,alpha:1},38).wait(11).to({_off:true},1).wait(94));
	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(49).to({_off:false},1).wait(14).to({_off:true},1).wait(79));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(64).to({_off:false},1).wait(79));

	// Слой 10
	this.instance_19 = new lib.oops();
	this.instance_19.setTransform(769.5,539.8,0.521,0.521);
	this.instance_19.alpha = 0.012;
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(77).to({_off:false},0).to({scaleX:1,scaleY:1,x:774.7,y:479.6,alpha:1},3).to({scaleX:1.27,scaleY:1.27,x:760.7,y:327.7,alpha:0.012},14).wait(50));

	// Слой 4
	this.instance_20 = new lib.pp1();
	this.instance_20.setTransform(676,520.5);

	this.instance_21 = new lib.pp2();
	this.instance_21.setTransform(676,520.5);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(67).to({_off:true},1).wait(76));
	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(67).to({_off:false},1).wait(76));

	// Слой 3
	this.instance_22 = new lib.chair();
	this.instance_22.setTransform(681.9,452.5,1,1,0,0,180);

	this.instance_23 = new lib.chair();
	this.instance_23.setTransform(126.9,452.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22}]}).wait(144));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-436.3,6.6,1631.5,800.4);
p.frameBounds = [rect, new cjs.Rectangle(-425.6,6.6,1609.9,800.5), new cjs.Rectangle(-415.1,6.6,1588.4,800.5), new cjs.Rectangle(-404.5,6.6,1567.1,800.5), new cjs.Rectangle(-393.9,6.6,1545.6,800.5), new cjs.Rectangle(-383.4,6.6,1524.1,800.5), new cjs.Rectangle(-372.8,6.6,1502.6,800.5), new cjs.Rectangle(-362.2,6.6,1481.2,800.5), new cjs.Rectangle(-351.6,6.6,1459.7,800.5), new cjs.Rectangle(-341,6.6,1438.2,800.5), new cjs.Rectangle(-330.5,6.6,1416.8,800.5), new cjs.Rectangle(-319.9,6.6,1395.3,800.5), new cjs.Rectangle(-309.3,6.6,1373.8,800.5), new cjs.Rectangle(-298.8,6.6,1352.4,800.5), new cjs.Rectangle(-288.2,6.6,1330.9,800.5), new cjs.Rectangle(-277.6,6.6,1309.4,800.5), new cjs.Rectangle(-267,6.6,1288,800.5), new cjs.Rectangle(-256.4,6.6,1266.5,800.5), new cjs.Rectangle(-245.9,6.6,1245,800.5), new cjs.Rectangle(-235.3,6.6,1223.6,800.5), new cjs.Rectangle(-224.7,6.6,1202.1,800.5), new cjs.Rectangle(-214.2,6.6,1180.7,800.5), new cjs.Rectangle(-203.6,6.6,1159.1,800.5), new cjs.Rectangle(-193,6.6,1137.7,800.5), new cjs.Rectangle(-182.4,6.6,1116.2,800.4), new cjs.Rectangle(-171.9,6.6,1094.8,800.5), new cjs.Rectangle(-161.3,6.6,1073.4,800.5), new cjs.Rectangle(-150.8,6.6,1051.9,800.5), new cjs.Rectangle(-140.2,6.6,1030.4,800.5), new cjs.Rectangle(-129.6,6.6,1009,800.5), new cjs.Rectangle(-119,6.6,987.5,800.5), new cjs.Rectangle(-108.4,6.6,966,800.5), new cjs.Rectangle(-97.9,6.6,944.6,800.5), new cjs.Rectangle(-87.3,6.6,923.1,800.5), new cjs.Rectangle(-76.7,6.6,901.6,800.5), new cjs.Rectangle(-66.2,6.6,880.2,800.5), new cjs.Rectangle(-55.6,6.6,858.7,800.5), new cjs.Rectangle(-45,6.6,837.4,800.5), rect=new cjs.Rectangle(-34.5,6.6,826.9,800.5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(9.8,6.6,782.6,800.5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(9.8,6.6,790.2,800.5), new cjs.Rectangle(9.8,6.6,801.2,800.5), new cjs.Rectangle(9.8,6.6,812.3,800.5), new cjs.Rectangle(9.8,6.6,823.4,818.1), new cjs.Rectangle(9.8,6.6,823.5,818.1), new cjs.Rectangle(9.8,6.6,823.6,818.1), new cjs.Rectangle(9.8,6.6,823.7,818.1), new cjs.Rectangle(9.8,6.6,823.8,818.1), new cjs.Rectangle(9.8,6.6,824,818.1), new cjs.Rectangle(9.8,6.6,824.1,818.1), new cjs.Rectangle(9.8,6.6,824.3,818.1), new cjs.Rectangle(9.8,6.6,824.4,818.1), new cjs.Rectangle(9.8,6.6,824.5,818.1), new cjs.Rectangle(9.8,6.6,824.6,818.1), new cjs.Rectangle(9.8,6.6,824.7,818.1), new cjs.Rectangle(9.8,6.6,824.9,818.1), new cjs.Rectangle(9.8,6.6,825,818.1), rect=new cjs.Rectangle(9.8,6.6,825.2,818.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(9.8,6.6,825.2,818), rect, rect=new cjs.Rectangle(9.8,6.6,825.2,818.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.little_heart_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.body_little_heart_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-150,90,300);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.skin_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_6_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.skin_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_5_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.skin_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_4_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.skin_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_3_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.skin_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_2_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.skin_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.skin_1_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,604.5);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(0,120,0.842,0.842);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(39).to({regY:0.2,scaleX:0.26,scaleY:0.26,y:0.1},0).to({regY:0,scaleX:0.84,scaleY:0.84,y:120,alpha:1},20).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(210,-90,0.842,0.842);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(29).to({regX:0.2,regY:-0.2,scaleX:0.26,scaleY:0.26,x:0.1,y:0},0).to({regX:0,regY:0,scaleX:0.84,scaleY:0.84,x:210,y:-90,alpha:1},20).wait(11));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-209.9,-90,0.842,0.842);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({scaleX:0.26,scaleY:0.26,x:0,y:0},0).to({scaleX:0.84,scaleY:0.84,x:-209.9,y:-90,alpha:1},20).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-369.9,-240.9,742.1,504.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-160,-233.1,532.2,496.3), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-161.8,-233.1,534,496.3), new cjs.Rectangle(-177.9,-233.1,550.1,496.3), new cjs.Rectangle(-193.9,-233.1,566.1,496.3), new cjs.Rectangle(-209.9,-143.9,369.9,407.1), new cjs.Rectangle(-225.9,-153.6,385.9,416.8), new cjs.Rectangle(-241.9,-163.3,401.9,426.5), new cjs.Rectangle(-257.9,-173,417.9,436.2), new cjs.Rectangle(-273.9,-182.7,434,445.9), new cjs.Rectangle(-289.9,-192.4,450,455.6), new cjs.Rectangle(-305.9,-202.1,466,465.3), new cjs.Rectangle(-321.9,-211.8,485,475), new cjs.Rectangle(-337.9,-221.5,517,484.7), new cjs.Rectangle(-353.9,-231.2,549.1,494.4), new cjs.Rectangle(-369.9,-240.9,581.2,294.1), new cjs.Rectangle(-369.9,-240.9,597.2,296.7), new cjs.Rectangle(-369.9,-240.9,613.3,307.5), new cjs.Rectangle(-369.9,-240.9,629.4,318.5), new cjs.Rectangle(-369.9,-240.9,645.5,329.4), new cjs.Rectangle(-369.9,-240.9,661.6,340.3), new cjs.Rectangle(-369.9,-240.9,677.7,351.3), new cjs.Rectangle(-369.9,-240.9,693.7,362.2), new cjs.Rectangle(-369.9,-240.9,709.8,373.1), new cjs.Rectangle(-369.9,-240.9,725.9,384), new cjs.Rectangle(-369.9,-240.9,742.1,394.9), new cjs.Rectangle(-369.9,-240.9,742.1,405.7), new cjs.Rectangle(-369.9,-240.9,742.1,416.7), new cjs.Rectangle(-369.9,-240.9,742.1,427.6), new cjs.Rectangle(-369.9,-240.9,742.1,438.5), new cjs.Rectangle(-369.9,-240.9,742.1,449.5), new cjs.Rectangle(-369.9,-240.9,742.1,460.3), new cjs.Rectangle(-369.9,-240.9,742.1,471.2), new cjs.Rectangle(-369.9,-240.9,742.1,482.1), new cjs.Rectangle(-369.9,-240.9,742.1,493.1), new cjs.Rectangle(-369.9,-240.9,742.1,504.1)];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.instance = new lib.hero_main();
	this.instance.setTransform(585.7,294.1,0.53,0.53,0,0,0,369.2,554.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.heart = new lib.little_heart_mc();
	this.heart.setTransform(367,183);

	this.timeline.addTween(cjs.Tween.get(this.heart).wait(1));

	// hero
	this.instance_1 = new lib.boy_img();
	this.instance_1.setTransform(129,12,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// hero
	this.instance_2 = new lib.new_girl_img();
	this.instance_2.setTransform(212.3,75,0.529,0.529,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,3.4,786,594.2);
p.frameBounds = [rect];


(lib.hairstyle_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_6_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.hairstyle_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_5_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.hairstyle_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_4_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.hairstyle_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_3_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.hairstyle_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_2_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.hairstyle_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.1,45.1,0.562,0.562,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_1_img();
	this.instance.setTransform(-85,-85,0.944,0.944);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,180,175);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_3_mc();
	this.next_mc.setTransform(180.1,21,1,1,0,0,0,0.1,1);

	this.prev_mc = new lib.prev_3_mc();
	this.prev_mc.setTransform(-160,25);

	this.set_3 = new lib.set_0_mc();
	this.set_3.setTransform(0,-700);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_3},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-750,500,992.3);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(60.1,181,1,1,0,0,0,0.1,1);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-60,180);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-700);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_1_mc();
	this.instance.setTransform(0,0,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-750,600,1152.3);
p.frameBounds = [rect];


(lib.closet_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.wings_0 = new lib.wings_0_mc();
	this.wings_0.setTransform(208,-150);
	this.wings_0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.wings_0).wait(2).to({_off:false},0).wait(1));

	// options
	this.skin_4 = new lib.skin_4_mc();
	this.skin_4.setTransform(-130,0);

	this.skin_5 = new lib.skin_5_mc();
	this.skin_5.setTransform(0,40);

	this.skin_6 = new lib.skin_6_mc();
	this.skin_6.setTransform(130,0);

	this.skin_1 = new lib.skin_1_mc();
	this.skin_1.setTransform(-140,-160);

	this.skin_2 = new lib.skin_2_mc();
	this.skin_2.setTransform(0,-120);

	this.skin_3 = new lib.skin_3_mc();
	this.skin_3.setTransform(140,-160);

	this.hair_4 = new lib.hairstyle_4_mc();
	this.hair_4.setTransform(-130,0);

	this.hair_5 = new lib.hairstyle_5_mc();
	this.hair_5.setTransform(0,40);

	this.hair_6 = new lib.hairstyle_6_mc();
	this.hair_6.setTransform(130,0);

	this.hair_1 = new lib.hairstyle_1_mc();
	this.hair_1.setTransform(-140,-160);

	this.hair_2 = new lib.hairstyle_2_mc();
	this.hair_2.setTransform(0,-120);

	this.hair_3 = new lib.hairstyle_3_mc();
	this.hair_3.setTransform(140,-160);

	this.wings_2 = new lib.wings_2_mc();
	this.wings_2.setTransform(0,45);

	this.wings_1 = new lib.wings_1_mc();
	this.wings_1.setTransform(0,-100);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.skin_3},{t:this.skin_2},{t:this.skin_1},{t:this.skin_6},{t:this.skin_5},{t:this.skin_4}]}).to({state:[{t:this.hair_3},{t:this.hair_2},{t:this.hair_1},{t:this.hair_6},{t:this.hair_5},{t:this.hair_4}]},1).to({state:[{t:this.wings_1},{t:this.wings_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-245,460,375);
p.frameBounds = [rect, rect, new cjs.Rectangle(-125,-172.5,353,290)];


(lib.CartoonScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.flipping_btn();
	this.next_btn.setTransform(400,520);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.flipping_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.cartoons_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_4_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1261.9);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-245,460,375);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(570,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(690,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(400,420);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.5;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(393.6,296.5,1,1,0,0,0,393.6,297.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.background_1_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.5;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.big_bang_comp = new lib.big_bang_1_mc();
	this.big_bang_comp.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.big_bang_comp).wait(1));

	// bg
	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1261.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(530,540);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(270,540);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.102;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1180);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(430,350,1,1,0,-45,135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:430,y:350,scaleX:1,scaleY:1,rotation:0,regX:0,regY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,scaleX:1,scaleY:1,rotation:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,scaleX:1,scaleY:1,rotation:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:324,y:313,scaleX:0.874,scaleY:0.874,rotation:64.2,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,scaleX:1,scaleY:1,rotation:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:650,y:520,scaleX:1,scaleY:1,rotation:45,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,scaleX:1,scaleY:1,rotation:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-34,skewY:146,x:295.1,y:310,scaleX:0.833,scaleY:0.833,rotation:0,regX:-0.1,regY:0.1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:390,y:400,scaleX:0.833,scaleY:0.833,rotation:-45,regX:0,regY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(371.4,283.2,0.736,0.736,0,10.5,-169.5,-2.1,1.2);

	this.object_3 = new lib.arrow_2_mc();
	this.object_3.setTransform(382.7,292.2,0.736,0.736,60,0,0,-1.9,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).wait(6));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:50}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:400,y:150}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(410,390);

	this.object_4 = new lib.object_4_3_mc();
	this.object_4.setTransform(333,355);

	this.object_5 = new lib.object_5_3_mc();
	this.object_5.setTransform(400,300);

	this.object_6 = new lib.object_6_3_mc();
	this.object_6.setTransform(663,525);

	this.object_7 = new lib.object_7_3_mc();
	this.object_7.setTransform(400,300);

	this.object_8 = new lib.object_8_3_mc();
	this.object_8.setTransform(270,340);

	this.object_9 = new lib.object_9_3_mc();
	this.object_9.setTransform(412,387);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_4}]},2).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).wait(1));

	// objects
	this.subject_1 = new lib.anim2();
	this.subject_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_2 = new lib.anim4();
	this.subject_2.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_3 = new lib.anim6();
	this.subject_3.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_4 = new lib.anim8();
	this.subject_4.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_5 = new lib.anim9();
	this.subject_5.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_6 = new lib.anim11();
	this.subject_6.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_7 = new lib.anim13();
	this.subject_7.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_8 = new lib.anim15();
	this.subject_8.setTransform(400,300,1,1,0,0,0,400,300);

	this.subject_9 = new lib.anim17();
	this.subject_9.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,-329.4,776,930.4);
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(16.4,-139,776,740), new cjs.Rectangle(16.4,-329.4,776,974.4), new cjs.Rectangle(-436.3,-329.4,1631.5,1136.4), rect=new cjs.Rectangle(9.8,-329.4,782.6,1154.1), rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_1_mc.setTransform(250,330);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.hero();
	this.hero_1.setTransform(667.3,547,0.968,0.968,0,0,0,369.2,554.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-420,1083.1,1527.8);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(720,520,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.938,0.938);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(-2,-1,1,1,0,0,0,-2,-1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1305.4);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(720,520,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.813,0.813);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-420,1295.7,1527.8);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(60.1,181,1,1,0,0,0,0.1,1);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-60,180);

	this.set_2 = new lib.set_0_mc();
	this.set_2.setTransform(0,-700);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_2},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_1_mc();
	this.instance.setTransform(0,0,0.892,0.892);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-750,580,1152.3);
p.frameBounds = [rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1},{t:this.pointer_2}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(280,320);

	this.dressupPanel_2_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_2_mc.setTransform(550,360);

	this.dressupPanel_3_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_3_mc.setTransform(580,400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dressupPanel_1_mc}]}).to({state:[{t:this.dressupPanel_2_mc}]},1).to({state:[{t:this.dressupPanel_3_mc}]},1).wait(1));

	// objects
	this.hero_1 = new lib.hero();
	this.hero_1.setTransform(655.7,314.1,0.503,0.503,0,0,0,369.2,554.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1).to({regX:369.3,scaleX:0.46,scaleY:0.46,x:201.4,y:312.5},0).wait(1).to({regX:369.2,scaleX:0.63,scaleY:0.63,skewY:180,x:219.4,y:376.6},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-430,855.8,1152.3);
p.frameBounds = [rect, new cjs.Rectangle(35.1,-390,764.9,992.3), new cjs.Rectangle(-16.7,-522.2,838,1260.9)];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(720,520,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.938,0.938);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(0.1,1,1,1,0,0,0,0.1,1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-430,1262.7,1406);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_3 = new lib.CartoonScreen();

	this.instance_4 = new lib.SelectionScreen();
	this.instance_4.setTransform(-1,1,1,1,0,0,0,-1,1);

	this.instance_5 = new lib.LocationScreen_1();
	this.instance_5.setTransform(-1,0.5,1,1,0,0,0,-1,0.5);

	this.instance_6 = new lib.LocationScreen_2();
	this.instance_6.setTransform(-1,-1.3,1,1,0,0,0,-1,-1.3);

	this.instance_7 = new lib.LocationScreen_3();
	this.instance_7.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_8 = new lib.RedirectScreen();

	this.instance_9 = new lib.ResultScreen();
	this.instance_9.setTransform(-400.9,-299,1,1,0,0,0,-400.9,-299);

	this.instance_10 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_11 = new lib.TrackMove();
	this.instance_11.setTransform(270,50);

	this.instance_12 = new lib.Cursor();
	this.instance_12.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_13 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_12},{t:this.instance_11},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_13}]},1).to({state:[]},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9), rect=new cjs.Rectangle(-262.6,-280.8,1262.7,1261.9), rect, new cjs.Rectangle(-262.6,-420,1295.7,1527.8), new cjs.Rectangle(-262.6,-430,1262.7,1406), new cjs.Rectangle(-262.6,-329.4,1262.7,1305.4), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1180), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;