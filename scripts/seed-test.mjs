import fs from "node:fs"; import crypto from "node:crypto";
const hash=(p)=>{const salt=crypto.randomBytes(16).toString("hex");return{salt,hash:crypto.scryptSync(p,salt,64).toString("hex")}};
const admin=hash("admin-test-pass"); const creator=hash("creator-test-pass");
const old=new Date(Date.now()-4*86400*1000).toISOString();
const db={users:[{id:"admin1",email:"admin@tipdao.test",passHash:admin.hash,salt:admin.salt,role:"admin",createdAt:old},{id:"creator1",email:"creator@tipdao.test",passHash:creator.hash,salt:creator.salt,role:"creator",createdAt:old}],
creators:[
{userId:"creator2",username:"arifmusic",displayName:"Arif Music",bio:"Bangla acoustic covers and original songs every week.",category:"Music",payoutMethod:"nagad",payoutNumber:"01800000000",membershipTitle:"Backstage pass",membershipPrice:250,blocked:false,createdAt:old},
{userId:"creator3",username:"nusratwrites",displayName:"Nusrat Writes",bio:"Short stories, poems and writing classes in Bangla.",category:"Writing",payoutMethod:"rocket",payoutNumber:"01900000000",membershipTitle:"Reader circle",membershipPrice:200,blocked:false,createdAt:old},
{userId:"creator1",username:"demo",displayName:"Demo Creator",bio:"I make study notes and videos for Bangladeshi students.",category:"Teaching",payoutMethod:"bkash",payoutNumber:"01700000000",membershipTitle:"Supporter membership",membershipPrice:300,blocked:false,createdAt:old}],
payments:[
{id:"paywall2",creatorUsername:"demo",kind:"support",productId:null,amount:200,gatewayCost:5,platformFee:10,creatorNet:185,method:"nagad",senderNumber:"01900000000",txnId:"TESTWALL2",supporterName:"Rahim",supporterEmail:"rahim@tipdao.test",message:"Your notes helped me pass. Keep going.",showOnWall:true,status:"approved",accessTokenHash:"y",createdAt:old,approvedAt:old,reviewedBy:"admin@tipdao.test"},
{id:"payold",creatorUsername:"demo",kind:"support",productId:null,amount:1000,gatewayCost:25,platformFee:50,creatorNet:925,method:"bkash",senderNumber:"01800000000",txnId:"TESTOLD1",supporterName:"Test Supporter",supporterEmail:"fan@tipdao.test",message:"Great work, keep going.",showOnWall:true,status:"approved",accessTokenHash:"x",createdAt:old,approvedAt:old,reviewedBy:"admin@tipdao.test"}],
products:[{id:"prod1",creatorUsername:"demo",title:"Exam Notes Pack",description:"Clean PDF notes and practice questions.",price:200,delivery:"https://example.com/private-notes",active:true,createdAt:old}],
posts:[{id:"post1",creatorUsername:"demo",title:"Free study plan",body:"Study one chapter daily and revise on Friday.",locked:false,createdAt:old},{id:"post2",creatorUsername:"demo",title:"Members masterclass",body:"Secret member lesson content.",locked:true,createdAt:old}],
follows:[{id:"fol1",creatorUsername:"demo",email:"a@tipdao.test",createdAt:old},{id:"fol2",creatorUsername:"demo",email:"b@tipdao.test",createdAt:old},{id:"fol3",creatorUsername:"arifmusic",email:"c@tipdao.test",createdAt:old}],memberships:[],payouts:[],ledger:[{id:"led1",type:"payment.approved",creatorUsername:"demo",amount:925,note:"gross 1000 gateway 25 platform 50",refId:"payold",createdAt:old}],audit:[],
settings:{receiving:{bkash:"01711111111",nagad:"01811111111",rocket:"01911111111"},gatewayCostPercent:2.5}};
fs.mkdirSync(".data",{recursive:true}); fs.writeFileSync(".data/db.json",JSON.stringify(db,null,2));
console.log("seeded local test db (test numbers only)");
// Demo preview richness for screenshots (test data only)
