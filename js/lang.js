/* คำแปลของหน้า Portal */
var LANG_AT='#lang-none', LANG_DEF='';
var LANG_TH=`Solar|โซลาร์
Progress|ความคืบหน้า
Staff|พนักงาน
Menu|เมนู
Management System|ระบบบริหารจัดการ
EMAIL ADDRESS|อีเมล
PASSWORD|รหัสผ่าน
MENU|เมนู
Projects|โครงการ
Finance|การเงิน
Solar Monitoring|ติดตามโซลาร์
Work Progress|ความคืบหน้างาน
Performance (KPI)|ผลงาน (KPI)
Performance|ผลงาน
Employee Management|พนักงาน
Workload|ปริมาณงาน
Authorization|ตั้งค่าสิทธิ์
Overview|ภาพรวม
Overview (Current Status)|ภาพรวม (สถานะปัจจุบัน)
Update %Actual|อัปเดต %ผลจริง
Billing & Collection|วางบิลและรับเงิน
Bond & Retention|Bond และเงินประกันผลงาน
Action Center|เรื่องที่ต้องทำ
History|ประวัติ
Closure Tracking|ติดตามการปิดโครงการ
Team Structure|โครงสร้างทีม
Employee Directory|ทำเนียบพนักงาน
Workforce Analysis|วิเคราะห์บุคลากร
All Employees|พนักงานทั้งหมด
Training History|ประวัติการอบรม
KPI Detail|รายละเอียด KPI
Data Entry|กรอกข้อมูล
Monitor|ติดตามภาพรวม
Report|รายงาน
Role|ตำแหน่ง`;
var LANG_EN=`กรุณาเข้าสู่ระบบเพื่อใช้งานระบบบริหารจัดการ|Please sign in to continue
เข้าสู่ระบบ|Sign in
ออกจากระบบ|Sign out
เปิดเมนู|Open menu
เมนูหลัก|Main menu
เลือกหน้าที่ใช้บ่อย ไม่เกิน 4 หน้า|Pick the pages you use most, up to 4
เลือกปุ่มบนแถบล่าง|Choose bottom bar buttons
จัดให้อัตโนมัติ|Choose for me
ติดตั้งแอปในเครื่องนี้|Install this app
ติดตั้งแอปบน iPhone|Install on iPhone
เปิดหน้านี้ด้วย Safari|Open this page in Safari
กดปุ่มแชร์ (สี่เหลี่ยมมีลูกศรชี้ขึ้น)|Tap Share (the square with an arrow pointing up)
เลือก "เพิ่มไปยังหน้าจอโฮม" แล้วกด "เพิ่ม"|Choose "Add to Home Screen", then tap "Add"
เข้าใจแล้ว|Got it
เมนู|Menu
ย่อหรือขยายเมนู|Collapse or expand the menu
แสดง|Show
ซ่อน|Hide
รหัสผ่าน|Password
รหัสผ่านไม่ถูกต้อง|Incorrect password
ไม่พบอีเมลนี้ในระบบ OMA|This e-mail is not registered in OMA
เชื่อมต่อระบบไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง|Could not connect. Check your internet and try again.
กำลังตรวจสอบ...|Checking...
กำลังโหลด|Loading
กรุณากรอกข้อมูลให้ครบถ้วน|Please fill in both fields
อีเมลหรือรหัสผ่านไม่ถูกต้อง|Incorrect e-mail or password
ตั้งค่าสิทธิ์|Access settings
ผู้ใช้งาน|Users
สิทธิ์ตามตำแหน่ง|Access by role
โครงการ|Projects
สิทธิ์ในแอปลูก (ละเอียด)|Access inside each app
ผู้ใช้งานทั้งหมด|All users
+ เพิ่มผู้ใช้|+ Add user
เพิ่มผู้ใช้|Add user
แก้ไขผู้ใช้|Edit user
ชื่อ|Name
ชื่อ-นามสกุล|Full name
อีเมล|E-mail
ตำแหน่ง|Role
ตำแหน่ง (role)|Role
สถานะ|Status
ใช้งาน|Active
ปิด|Off
แก้ไข|Edit
ลบ|Delete
เอาออก|Remove
บันทึก|Save
ยกเลิก|Cancel
กำลังบันทึก…|Saving…
กำลังบันทึก...|Saving...
ยังไม่มีผู้ใช้|No users yet
ยังไม่มีชื่อ|No name yet
ยังไม่ผูกโครงการ|No projects linked
ยังไม่เปลี่ยนรหัส|Password not changed yet
ทุกโครงการ|All projects
เฉพาะโครงการของตัวเอง|Own projects only
โครงการที่เห็น|Projects visible
โครงการที่เข้าถึงได้|Projects this user can open
รหัสผ่านเริ่มต้น|Starting password
ตั้งรหัสผ่านใหม่ (เว้นว่าง = ไม่เปลี่ยน)|New password (blank = no change)
เปิดใช้งานบัญชีนี้|This account is active
พิมพ์รหัสหรือชื่อโครงการเพื่อค้นหา…|Type a project code or name…
เลือกครบทุกโครงการแล้ว|All projects are selected
ไม่พบโครงการที่ค้นหา|No matching projects
ยังไม่มีโครงการ — เพิ่มได้ที่แท็บ “โครงการ”|No projects yet. Add them in the “Projects” tab
สิทธิ์การเข้าถึงตามตำแหน่ง|Access by role
ขอบเขตโครงการ|Project scope
คลิกเพื่อติ๊ก/ปลดติ๊กทั้งคอลัมน์|Click to tick or untick the whole column
บันทึกสิทธิ์|Save access
บันทึกสิทธิ์แอปนี้|Save access for this app
บันทึกโครงการ|Save projects
บันทึกผู้ใช้แล้ว|User saved
ลบผู้ใช้แล้ว|User deleted
บันทึกสิทธิ์ตามตำแหน่งแล้ว|Access by role saved
บันทึกสิทธิ์แอปนี้แล้ว|Access for this app saved
บันทึกโครงการแล้ว|Projects saved
รหัส|Code
รหัสโครงการ|Project code
ชื่อโครงการ|Project name
+ เพิ่มแถว|+ Add row
ดาวน์โหลด Excel (CSV)|Download Excel (CSV)
ยังไม่มีโครงการให้ดาวน์โหลด|No projects to download
หน้า / ฟีเจอร์|Page / feature
ยังไม่มีแอปลูกที่ลงทะเบียนสิทธิ์ระดับหน้าไว้|No apps have page-level access yet
โหลดข้อมูลไม่สำเร็จ|Could not load the data
อีเมลไม่ถูกต้อง|The e-mail address is not valid
✏️ แก้ไขข้อมูล (เพิ่ม/ลบ พนักงานและการอบรม)|✏️ Edit data (add or remove employees and training)
ที่มาการคำนวณ (Calculation basis)|Calculation basis
Admin (ผู้ดูแลระบบ)|Admin
Manager (ผู้บริหาร)|Manager
หัวหน้าโครงการ|Project head
Viewer (ดูอย่างเดียว)|Viewer (view only)
ปิดใช้งาน|Turned off
ค้นหาชื่อหรืออีเมล|Search name or e-mail
ทุกเมนู|All menus
เฉพาะโครงการที่เลือก|Selected projects only
เมนูที่เห็น|Menus visible
ตามตำแหน่ง|Same as role
กำหนดเฉพาะคนนี้|Just for this person
ตั้งรหัสผ่านใหม่|Set a new password
รหัสผ่านใหม่|New password
ปิดแล้วเข้าสู่ระบบไม่ได้ ข้อมูลยังอยู่|When off, this person cannot sign in. Their data stays.
ค้นหารหัสหรือชื่อโครงการ|Search project code or name
ผู้ใช้ใหม่|New user
สุ่มให้|Generate
จดหรือส่งให้เจ้าของบัญชีก่อนกดบันทึก ระบบจะให้เปลี่ยนเองตอนเข้าใช้ครั้งแรก|Write it down or send it to the owner before saving. They will be asked to change it at first sign-in.
อย่างน้อย 8 ตัว|At least 8 characters
เฉพาะที่ผูกกับแต่ละคน|Only those linked to each person
เปิดทั้งหมด|Turn all on
ปิดทั้งหมด|Turn all off
คัดลอกจาก|Copy from
คัดลอกจากตำแหน่งอื่น|Copy from another role
คัดลอกแล้ว ตรวจดูก่อนกดบันทึก|Copied. Check it, then save.
เห็นทุกหน้า|All pages
อัปเดตความคืบหน้า|Update progress
เพิ่ม แก้ไข ลบข้อมูล|Add, edit and delete data
ดูวิธีคำนวณ|See how it is calculated
เปิดใช้ตำแหน่งนี้|This role is active
ปิดแล้วจะเลือกให้ผู้ใช้ใหม่ไม่ได้|When off, it cannot be given to new users
ยังไม่บันทึก|Not saved yet
ทั้งหมด|All
กำลังบันทึก|Saving
เพิ่มโครงการ|Add project
ไม่พบผู้ใช้ที่ค้นหา|No matching users
ยังไม่มีโครงการ เพิ่มได้ที่แท็บโครงการ|No projects yet. Add them in the Projects tab.
อีเมลนี้มีอยู่แล้ว|This e-mail is already used
เลือกตำแหน่งก่อน|Choose a role first
เลือกโครงการอย่างน้อย 1 โครงการ|Choose at least 1 project
เลือกเมนูอย่างน้อย 1 เมนู|Choose at least 1 menu
รหัสผ่านต้องมีอย่างน้อย 8 ตัว|The password needs at least 8 characters
เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง|Could not connect. Try again.
ลองใหม่|Try again
บันทึกไม่สำเร็จ|Could not save
บันทึกสิทธิ์แล้ว มีผลเมื่อผู้ใช้เปิดหน้าครั้งถัดไป|Access saved. It applies the next time each user opens a page.
ต้องเหลืออย่างน้อย 1 หน้า ถ้าไม่ให้เห็นเลย ให้ปิดสวิตช์ของเมนูนี้|At least 1 page must stay on. To hide it completely, turn this menu off.
ผู้ดูแลระบบเห็นทุกเมนูและทุกโครงการเสมอ แก้ไม่ได้ เพื่อกันล็อกตัวเองออกจากหน้านี้|Admins always see every menu and project. This cannot be changed, so you cannot lock yourself out.
ยังไม่ได้บันทึก ปิดเลยหรือไม่|You have unsaved changes. Close anyway?
มีคนกำลังบันทึกอยู่ ลองใหม่อีกครั้ง|Someone else is saving. Try again.
ลบบัญชีตัวเองไม่ได้|You cannot delete your own account
ต้องเหลือ Admin อย่างน้อย 1 คนในระบบ|At least 1 admin must remain
อยู่ระหว่างพัฒนา|In development`;
var LANG_TH_R=[];
var LANG_EN_R=[
[/^กำลังโหลดเนื้อหาสำหรับโมดูล (.+?)\.\.\.$/,'Loading $1...'],[/^ลบผู้ใช้ (.+?) \?$/,'Delete user $1?'],[/^ไม่สามารถเชื่อมต่อฐานข้อมูลสิทธิ์ส่วนกลางได้: (.+)$/,'Could not reach the sign-in service: $1'],[/^(.+) \(เฉพาะ Admin\)$/,'$1 (Admin only)'],[/^(\d+) โครงการ$/,'$1 projects'],[/^(\d+) หน้า$/,'$1 pages'],[/^(\d+) คน$/,'$1 people'],[/^(\d+) เมนู$/,'$1 menus'],[/^เห็น (\d+) จาก (\d+) หน้า$/,'$1 of $2 pages'],[/^เอาออก (.+)$/,'Remove $1'],[/^ชื่อโครงการ (.+)$/,'Project name $1'],[/^ใช้งาน (.+)$/,'Active $1'],[/^ลบ (.+)$/,'Delete $1'],[/^ใส่ชื่อโครงการ (.+)$/,'Enter a name for $1'],[/^มีรหัส (.+) อยู่แล้ว$/,'$1 is already in the list'],[/^(.+) จะไม่เห็นเมนูใดเลย บันทึกหรือไม่$/,'$1 will not see any menu. Save anyway?'],[/^มีผู้ใช้ (\d+) คนผูกกับ (.+) ลบออกจากรายการหรือไม่$/,'$1 users are linked to $2. Remove it from the list?']
];

/* โหมดภาษา ไทย / อังกฤษ — ไฟล์นี้เหมือนกันทุกแอป แก้ที่ไหนต้องคัดลอกไปทุกแอป (คำแปลของแต่ละแอปอยู่ในไฟล์ LangWords)
   - หน้าเว็บวาดเหมือนเดิมทุกอย่าง ไฟล์นี้แปลเฉพาะข้อความที่ขึ้นจอ ไม่แตะข้อมูล ค่าในช่องกรอก หรือสิ่งที่บันทึกลงชีต
   - ยังไม่เคยเลือกภาษา = แสดงเหมือนเดิม
   - กดปุ่มที่แอปไหนหรือที่ Portal ก็เปลี่ยนพร้อมกันทุกแอปที่เปิดอยู่
   - LANG_TH: อังกฤษ → ไทย (กลับเป็นอังกฤษให้เอง) · LANG_EN: ข้อความที่ต้นฉบับเป็นไทย
     เขียนเป็น object หรือเป็นบรรทัดละคู่ "ต้นฉบับ|คำแปล" ก็ได้
   - LANG_TH_R / LANG_EN_R: กฎสำหรับประโยคที่มีตัวเลขหรือชื่อ โดย $1 $2 คือส่วนที่จับได้ (แปลต่อให้ด้วย) */
var LANG_MON=[['Jan','ม.ค.','January','มกราคม'],['Feb','ก.พ.','February','กุมภาพันธ์'],['Mar','มี.ค.','March','มีนาคม'],['Apr','เม.ย.','April','เมษายน'],['May','พ.ค.','May','พฤษภาคม'],['Jun','มิ.ย.','June','มิถุนายน'],['Jul','ก.ค.','July','กรกฎาคม'],['Aug','ส.ค.','August','สิงหาคม'],['Sep','ก.ย.','September','กันยายน'],['Oct','ต.ค.','October','ตุลาคม'],['Nov','พ.ย.','November','พฤศจิกายน'],['Dec','ธ.ค.','December','ธันวาคม']];
/* คำที่ใช้ร่วมกันทุกแอป (คำแปลใน LangWords ของแอปมาก่อนเสมอ) */
var LANG_BASE=`Overview|ภาพรวม
Project|โครงการ
Projects|โครงการ
All Projects|ทุกโครงการ
All projects|ทุกโครงการ
Project Type|ประเภทโครงการ
Project Name|ชื่อโครงการ
Contract|สัญญา
Contracts|สัญญา
Contract Value|มูลค่าสัญญา
Contract Start|เริ่มสัญญา
Contract End|สิ้นสุดสัญญา
Contract Type|ประเภทสัญญา
Customer|ลูกค้า
Customers|ลูกค้า
Type|ประเภท
Status|สถานะ
All Statuses|ทุกสถานะ
All statuses|ทุกสถานะ
Active|ดำเนินอยู่
Ended|สิ้นสุดแล้ว
Closed|ปิดแล้ว
Overdue|เลยกำหนด
Returned|ได้รับคืนแล้ว
Pending|รอดำเนินการ
Delayed|ล่าช้า
On Track|ตามแผน
On Plan|ตามแผน
Done|เสร็จแล้ว
Open|เปิดอยู่
Waiting|รอ
In Progress|กำลังดำเนินการ
In progress|กำลังดำเนินการ
On Hold|พักไว้
Planned|ตามแผน
Plan|แผน
Actual|ผลจริง
Variance|ส่วนต่าง
Remaining|คงเหลือ
Average|เฉลี่ย
Overall|รวม
Total|รวม
TOTAL|รวม
Total Value|มูลค่ารวม
Total Contracts|สัญญาทั้งหมด
No. of Contracts|จำนวนสัญญา
Value|มูลค่า
Amount|ยอดเงิน
Amount (Baht)|ยอดเงิน (บาท)
Amount (MB)|ยอดเงิน (ล้านบาท)
Baht|บาท
Million baht|ล้านบาท
MB|ล้านบาท
Items|รายการ
Item|รายการ
Date|วันที่
Start|เริ่ม
End|สิ้นสุด
Start Date|วันเริ่ม
End Date|วันสิ้นสุด
Due|ครบกำหนด
Due Date|วันครบกำหนด
Due date|วันครบกำหนด
Due Today|ครบกำหนดวันนี้
Issue Date|วันที่ออก
Period|ช่วงเวลา
Duration|ระยะเวลา
Year|ปี
Month|เดือน
Week|สัปดาห์
Day|วัน
Days|วัน
All Years|ทุกปี
Today|วันนี้
TODAY|วันนี้
Previous year|ปีก่อน
Next year|ปีถัดไป
No.|ลำดับ
Name|ชื่อ
Description|รายละเอียด
Note|หมายเหตุ
Other|อื่น ๆ
All|ทั้งหมด
None|ไม่มี
Yes|ใช่
No|ไม่ใช่
Bank|ธนาคาร
Documents|เอกสาร
Document No.|เลขที่เอกสาร
Doc No.|เลขที่เอกสาร
Ref. Code|รหัสโครงการ
Invoice No.|เลขใบแจ้งหนี้
Invoice No|เลขใบแจ้งหนี้
In Charge|ผู้รับผิดชอบ
Maintenance|บำรุงรักษา
Warranty|ประกัน
Investment|ลงทุน
Updated|อัปเดต
Data as of|ข้อมูลถึง
As of|ณ วันที่
Filter|ตัวกรอง
Clear|ล้าง
Clear all|ล้างทั้งหมด
Clear filter|ล้างตัวกรอง
Clear filters|ล้างตัวกรอง
Clear Filter|ล้างตัวกรอง
Search|ค้นหา
Show|แสดง
Hide|ซ่อน
Show all|แสดงทั้งหมด
Show less|แสดงน้อยลง
Expand|ขยาย
Collapse|ย่อ
View|ดู
View Detail|ดูรายละเอียด
Edit|แก้ไข
Delete|ลบ
Add|เพิ่ม
+ Add|+ เพิ่ม
Remove|ลบ
Save|บันทึก
Save Changes|บันทึก
Saving…|กำลังบันทึก…
Saved|บันทึกแล้ว
Cancel|ยกเลิก
Close|ปิด
Undo|ย้อนกลับ
Copy|คัดลอก
Import|นำเข้า
Export|ส่งออก
Import Excel|นำเข้า Excel
Export CSV|ส่งออก CSV
Download|ดาวน์โหลด
Upload|อัปโหลด
Preview|ดูตัวอย่าง
Refresh|โหลดใหม่
Refresh data|โหลดข้อมูลใหม่
Refresh Data|โหลดข้อมูลใหม่
Loading…|กำลังโหลด…
Loading...|กำลังโหลด…
Failed to load|โหลดไม่สำเร็จ
Failed to load data|โหลดข้อมูลไม่สำเร็จ
Could not load data|โหลดข้อมูลไม่สำเร็จ
Could not load the data|โหลดข้อมูลไม่สำเร็จ
No data|ไม่มีข้อมูล
No data yet|ยังไม่มีข้อมูล
No projects|ไม่มีโครงการ
Nothing here|ไม่มีรายการ
No changes|ไม่มีการแก้ไข
Outstanding|ค้างอยู่
History|ประวัติ
Email|อีเมล
Phone|โทรศัพท์
Position|ตำแหน่ง
Project Timeline|ไทม์ไลน์โครงการ
Closed Contracts|สัญญาที่ปิดแล้ว
days overdue|วันที่เลยกำหนด
days left|วันที่เหลือ
Permission denied|สิทธิ์ไม่พอ`;
var LANG_BASE_EN=`สิทธิ์ไม่พอ|You do not have permission
กรุณาเข้าใช้งานผ่านหน้า OMA Portal|Please open this from the OMA Portal
ไม่ได้เชื่อมต่อระบบ|Not connected
เฉพาะ admin/manager เท่านั้น|Admin or manager only
ไม่มีสิทธิ์แก้ไขโครงการนี้|You cannot edit this project
ไม่มีสิทธิ์แก้โครงการนี้|You cannot edit this project
ไม่มีสิทธิ์ดูโครงการนี้|You cannot view this project
ไม่มีสิทธิ์กับโครงการนี้|You do not have access to this project`;
var LANG=(function(){
  var KEY='oma_lang', cur=null, memo={}, orig=new WeakMap(), ATTR=['title','placeholder','aria-label'], rev={}, k, kids=[], DEF=window.LANG_DEF===undefined?'en':window.LANG_DEF;
  function dict(d){ if(typeof d!=='string') return d||{}; var o={}; d.split('\n').forEach(function(l){ var i=l.indexOf('|'); if(i>0) o[l.slice(0,i)]=l.slice(i+1); }); return o; }
  var TH=dict(window.LANG_TH), EN=dict(window.LANG_EN), B=dict(LANG_BASE), THR=window.LANG_TH_R||[], ENR=window.LANG_EN_R||[];
  try{ cur=localStorage.getItem(KEY); }catch(e){}
  if(cur!=='th'&&cur!=='en') cur=null;
  if(!cur&&DEF&&innerWidth<=700) cur=DEF;   // มือถือ: ยังไม่เคยเลือก = ภาษาที่ปุ่มแสดงอยู่ จะได้ไม่ปนกัน
  for(k in B) if(!own(TH,k)) TH[k]=B[k];
  B=dict(LANG_BASE_EN); for(k in B) if(!own(EN,k)) EN[k]=B[k];
  for(k in TH) if(!own(rev,TH[k])) rev[TH[k]]=k;
  LANG_MON.forEach(function(m){ TH[m[0]]=m[1]; if(!TH[m[2]]) TH[m[2]]=m[3]; EN[m[1]]=m[0]; EN[m[3]]=m[2]; });
  function own(o,s){ return Object.prototype.hasOwnProperty.call(o,s); }
  var UNIT={day:'วัน',days:'วัน',month:'เดือน',months:'เดือน',year:'ปี',years:'ปี',yr:'ปี',yrs:'ปี',project:'โครงการ',projects:'โครงการ',contract:'สัญญา',contracts:'สัญญา',customer:'ราย',customers:'ราย',item:'รายการ',items:'รายการ',bond:'ฉบับ',bonds:'ฉบับ',invoice:'ใบ',invoices:'ใบ',installment:'งวด',installments:'งวด',task:'งาน',tasks:'งาน',employee:'คน',employees:'คน',person:'คน',people:'คน',record:'รายการ',records:'รายการ',hours:'ชม.',hrs:'ชม.',baht:'บาท'};
  var NUM='([+\\-−]?[\\d][\\d.,]*)', BE=[[/^ตรวจสอบสิทธิ์ไม่สำเร็จ: (.+)$/,'Could not check your access: $1'],[/^ไม่พบชีต (.+)$/,'Sheet $1 not found'],[/^ไม่พบคอลัมน์ (.+)$/,'Column $1 not found'],[/^ไม่พบโครงการ (.+)$/,'Project $1 not found'],[/^เกิดข้อผิดพลาด: (.+)$/,'Something went wrong: $1'],[/^ไฟล์ใหญ่เกิน (.+)$/,'The file is larger than $1']], BR=[
    [new RegExp('^'+NUM+' ([A-Za-z]+)$'),function(m,n,u){ u=u.toLowerCase(); return own(UNIT,u)?n+' '+UNIT[u]:m; }],
    [new RegExp('^of '+NUM+' ([a-z]+)$'),function(m,n,u){ return own(UNIT,u)?'จาก '+n+' '+UNIT[u]:m; }],
    [new RegExp('^'+NUM+' (?:of|/) '+NUM+' ([a-z]+)$'),function(m,a,b,u){ return own(UNIT,u)?a+' จาก '+b+' '+UNIT[u]:m; }],
    [new RegExp('^'+NUM+' of '+NUM+'$'),'$1 จาก $2'],
    [/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/,'$1 $2'],[/^Updated (.+)$/,'อัปเดต $1'],[/^As of (.+)$/,'ณ $1'],[/^Loading (.+?)(?:…|\.\.\.)$/,'กำลังโหลด $1…']];
  function dates(s,to){                                 // วันที่ในข้อความ: 25 Dec 2026 ↔ 25 ธ.ค. 2026
    return to==='th'
      ? s.replace(/\bSept\b/g,'Sep').replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) - (?=(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d)/g,function(m,a){ return TH[a]+' - '; })
         .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: ?'|[ -])(\d{4}|\d\d)\b/g,function(m,a,y){ return TH[a]+' '+y; })
      : s.replace(/(เ?[ก-ฮ]ิ?ี?\.[ก-ฮ]\.) (\d{4}|\d\d)(?!\d)/g,function(m,a,y){ return own(EN,a)?EN[a]+' '+(y>2400?y-543:y):m; });
  }
  function rule(s,r,to){
    for(var i=0,m;i<r.length;i++) if(m=s.match(r[i][0])){
      if(typeof r[i][1]==='function') return dates(r[i][1].apply(null,[].slice.call(m).concat([part])),to);
      return dates(r[i][1].replace(/\$(\d)/g,function(x,n){ return m[n]===undefined?'':part(m[n]); }),to);
    }
  }
  function part(s){
    var to=cur, d=to==='th'?TH:EN, r;
    if(own(d,s)) return d[s];
    if(to==='en'&&own(rev,s)) return rev[s];
    if(s.indexOf(' · ')>0){ r=rule(s,(to==='th'?THR:ENR).filter(function(x){ return String(x[0]).indexOf(' · ')>0; }),to); return r!==undefined?r:s.split(' · ').map(part).join(' · '); }
    r=rule(s,to==='th'?THR:ENR,to); if(r===undefined) r=rule(s,to==='th'?BR:BE,to); if(r!==undefined) return r;
    if(/[^\d]:$/.test(s)&&(r=part(s.slice(0,-1)))!==s.slice(0,-1)) return r+':';
    if(s.indexOf(', ')>0){ var a=s.split(', '), b=a.map(part); if(b.every(function(x,j){ return x!==a[j]; })) return b.join(', '); }
    r=dates(s,to); return to==='th'&&/[A-Za-z]{3}/.test(r)?s:r;      // ชื่อโครงการที่มีเดือนอยู่ในชื่อ ไม่ต้องแตะ
  }
  function tr(s){
    if(!cur||typeof s!=='string'||!/[A-Za-zก-๙]/.test(s)) return s;
    var key=cur+s; if(own(memo,key)) return memo[key];
    var m=s.match(/^([\s·•]*)([\s\S]*?)([\s·]*)$/), c=m[2].replace(/\u2060/g,'').replace(/\s+/g,' '), t=part(c);
    return memo[key]=t===c?s:m[1]+t+m[3];
  }
  // จำต้นฉบับไว้ สลับภาษากลับได้โดยไม่ต้องวาดหน้าใหม่
  function text(n){
    var p=n.parentNode, o=orig.get(n); if(!p||/^(script|style|textarea)$/i.test(p.tagName)||(p.closest&&p.closest('.lg'))) return;
    if(!o||n.nodeValue!==o.t) orig.set(n,o={s:n.nodeValue});
    o.t=tr(o.s); if(n.nodeValue===o.t) return;
    if(p.tagName==='OPTION'&&!p.hasAttribute('value')) p.setAttribute('value',o.s.replace(/\s+/g,' ').trim());   // ค่าที่บันทึกต้องเป็นคำเดิม
    n.nodeValue=o.t;
  }
  function attrs(e){
    ATTR.forEach(function(a){ var v=e.getAttribute(a); if(!v) return; var m=orig.get(e); if(!m) orig.set(e,m={}); if(!m[a]||m[a].t!==v) m[a]={s:v}; m[a].t=tr(m[a].s); if(m[a].t!==v) e.setAttribute(a,m[a].t); });
  }
  function walk(r){
    if(r.nodeType===3) return text(r); if(r.nodeType!==1||r.closest('.lg')) return;
    var w=document.createTreeWalker(r,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT), n=r;
    do{ if(n.nodeType===3) text(n); else attrs(n); }while(n=w.nextNode());
  }
  new MutationObserver(function(l){ if(!cur) return; l.forEach(function(m){ if(m.type==='childList') [].forEach.call(m.addedNodes,walk); else if(m.type==='characterData') text(m.target); else attrs(m.target); }); })
    .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
  // ตัวหนังสือในกราฟ (canvas) และกล่องถามยืนยันของเบราว์เซอร์
  ['fillText','strokeText','measureText'].forEach(function(f){ var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype, o=P&&P[f]; if(o) P[f]=function(s){ var a=[].slice.call(arguments); a[0]=tr(s); return o.apply(this,a); }; });
  ['alert','confirm'].forEach(function(f){ var o=window[f]; window[f]=function(s){ return o.call(window,tr(s)); }; });
  function charts(){ var C=window.Chart&&Chart.instances; if(C) Object.keys(C).forEach(function(i){ try{ C[i].update('none'); }catch(e){} }); }
  function mark(){ [].forEach.call(document.querySelectorAll('.lg button'),function(b){ b.setAttribute('aria-pressed',String((cur||(b.closest('.ps')?'th':DEF))===b.dataset.l)); }); document.documentElement.lang=cur||DEF||'th'; }
  function apply(l){ cur=l; try{ localStorage.setItem(KEY,l); }catch(e){} walk(document.body); mark(); charts(); kids.forEach(function(w){ try{ w.postMessage({omaLang:l},'*'); }catch(e){} }); }
  function set(l){ if(l!=='th'&&l!=='en') return; apply(l); if(window.top!==window) try{ window.top.postMessage({omaLangSet:l},'*'); }catch(e){} }
  // แอปลูกถามภาษาจาก Portal ตอนเปิด · Portal แจ้งทุกแอปเมื่อมีการเปลี่ยน
  window.addEventListener('message',function(e){
    var d=e.data; if(!d||typeof d!=='object') return;
    if(e.source===window.top&&window.top!==window){ if((d.omaLang==='th'||d.omaLang==='en')&&d.omaLang!==cur) apply(d.omaLang); return; }
    if(d.omaLangAsk&&e.source){ if(kids.indexOf(e.source)<0) kids.push(e.source); if(cur) e.source.postMessage({omaLang:cur},'*'); }
    if((d.omaLangSet==='th'||d.omaLangSet==='en')&&d.omaLangSet!==cur) apply(d.omaLangSet);
  });
  if(window.top!==window) try{ window.top.postMessage({omaLangAsk:1},'*'); }catch(e){}
  function button(){ return '<span class="lg" role="group" aria-label="ภาษา / Language"><button type="button" data-l="th" lang="th" onclick="LANG.set(\'th\')">TH</button><button type="button" data-l="en" lang="en" onclick="LANG.set(\'en\')">EN</button></span>'; }
  var at=document.querySelector(window.LANG_AT||'body'); if(at) at.insertAdjacentHTML(window.LANG_POS||'beforeend',button());
  if(cur) walk(document.body); mark();
  return {set:set,button:button,mark:mark,tr:tr,get:function(){ return cur; }};
})();
