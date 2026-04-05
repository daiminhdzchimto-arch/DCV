import React, { useState, useRef, useEffect } from 'react';
import { Edit2, Save, Plus, Trash2, Download, RefreshCw, ArrowRightLeft } from 'lucide-react';

const Home = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const captureRef = useRef(null);
  const [generatedId, setGeneratedId] = useState("");
  
  // State hoán đổi
  const [swapSource, setSwapSource] = useState(1);
  const [swapTarget, setSwapTarget] = useState(3);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // --- Hàm tạo ID ngẫu nhiên nâng cao ---
  const generateComplexID = (length: number) => {
    let result = '';
    const pools = {
      latin: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
      eastArabic: "٠١٢٣٤٥٦٧٨٩", // Số Đông Ả Rập
      roman: "ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫⅬⅭⅮⅯ", // Số La Mã
      greekUpper: "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ", // Hy Lạp hoa
      greekLower: "αβγδεζηθικλμνξοπρστυφχψω", // Hy Lạp thường
      hebrew: "אבגדהוזחטיכלמנסעפצקרשת", // Do Thái
      typographic: "§¶†‡@#%&?!©®™", // Glyphs typographic
      kanji: "一二三四五六七八九十百千万", // Số Hán đơn giản
      devanagari: "०१२३४५६७८९" // Số Phạn
    };

    const keys = Object.keys(pools);

    for (let i = 0; i < length; i++) {
      // Chọn ngẫu nhiên một loại ký tự
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      const pool = (pools as any)[randomKey];
      // Chọn ngẫu nhiên một ký tự từ pool đó
      result += pool.charAt(Math.floor(Math.random() * pool.length));
    }
    return result;
  };

  // --- Dữ liệu ---
  const [rules, setRules] = useState({
    title: "Đến giờ bạn nào chưa xuống thì đẩy lên ngồi cho kín hàng, và ghi vào những bạn xuống chào cờ muộn, vắng. Bạn nào xuống chậm, ngồi không đúng vị trí ghi lỗi.",
    notes: [
      "Nhóm 1: Đồng Linh phụ trách chịu trách nhiệm điểm danh các bạn.",
      "Nhóm 2: Xuân Huy phụ trách chịu trách nhiệm điểm danh các bạn.",
      "Nhóm 3: Ngọc Lan phụ trách chịu trách nhiệm điểm danh các bạn.",
      "Nhóm 4: Thảo phụ trách chịu trách nhiệm điểm danh các bạn.",
      "Lưu ý: bạn nào vắng thì đẩy dịch chỗ ngồi lên, nếu là không phép và muộn thì ghi lại tính lỗi."
    ]
  });

  const [groups, setGroups] = useState([
    {
      id: 1,
      name: "Nhóm 1",
      color: "bg-pink-300",
      members: [
        "Chu Trần An", "Lục Đại An", "Mã Lâm Anh", "Phan Tạ Hữu Bằng", 
        "Nguyễn Đức Cường", "Lâm Ngọc Huyền Diệu", "Nguyễn Tiến Dũng", 
        "Nông Trung Dũng", "Lê Minh Đạo", "Phạm Hải Đăng", 
        "Nguyễn Ngọc Khánh Đoan", "Đồng Thị Khánh Linh"
      ]
    },
    {
      id: 2,
      name: "Nhóm 2",
      color: "bg-green-400",
      members: [
        "Nguyễn Mã Tú Giang", "Phùng Thu Hà", "Trần Hanh", 
        "Trương Thanh Hiếu",
        "Nguyễn Thị Hồng Huế", 
        "Hồ Tá Huy", "Nguyễn Xuân Huy", "Nông Gia Huy",
        "Nông Gia Huy", "Trần Gia Huy", "Nguyễn Kim Khánh"
      ]
    },
    {
      id: 3,
      name: "Nhóm 3",
      color: "bg-yellow-300",
      members: [
        "Nông Nguyễn Tú Lan", "Sầm Ngọc Lan", "Dương Khánh Linh", "Nguyễn Thị Ngọc Linh",
        "Nông Hoàng Linh", "Bùi Gia Long", "Hoàng Duy Lợi", "Hoàng Sỹ Minh",
        "Lục Tuấn Minh", "Nông Tuệ Minh", "Hoàng Ngọc Bảo Nam"
      ]
    },
    {
      id: 4,
      name: "Nhóm 4",
      color: "bg-sky-400",
      members: [
        "Mã Linh Nga", "Đinh Bích Ngọc", "Lục Bảo Ngọc", "Trần Hồng Ngọc",
        "Nông Yến Nhi", "Nông Hoàng Phúc", "Ngô Thu Thảo", "Hoàng Thị Kim Thoa",
        "Lục Minh Thuận", "Mông Thúy Trang", "Hà Anh Tú"
      ]
    }
  ]);

  const generateInitialSeating = () => {
    const row1 = [];
    const row2 = [];
    
    // Hàng 1 (23 vị trí)
    for (let i = 1; i <= 23; i++) {
      let groupId = i <= 11 ? 3 : 1;
      row1.push({ id: `r1-${i}`, num: i, label: `Nhóm ${groupId}`, groupId: groupId });
    }

    // Hàng 2 (22 vị trí)
    for (let i = 1; i <= 22; i++) {
      let groupId = i <= 11 ? 4 : 2;
      row2.push({ id: `r2-${i}`, num: i, label: `Nhóm ${groupId}`, groupId: groupId });
    }
    return { row1, row2 };
  };

  const [seating, setSeating] = useState(generateInitialSeating());

  // --- Logic ---
  const handleMemberChange = (groupId: number, index: number, value: string) => {
    const newGroups = [...groups];
    const groupIndex = newGroups.findIndex(g => g.id === groupId);
    newGroups[groupIndex].members[index] = value;
    setGroups(newGroups);
  };

  const addMember = (groupId: number) => {
    const newGroups = [...groups];
    const groupIndex = newGroups.findIndex(g => g.id === groupId);
    newGroups[groupIndex].members.push("...");
    setGroups(newGroups);
  };

  const removeMember = (groupId: number, index: number) => {
    const newGroups = [...groups];
    const groupIndex = newGroups.findIndex(g => g.id === groupId);
    newGroups[groupIndex].members.splice(index, 1);
    setGroups(newGroups);
  };

  const handleSeatingChange = (rowKey: string, index: number, field: string, value: string) => {
    const newSeating = { ...seating };
    (newSeating as any)[rowKey][index][field] = value;
    setSeating(newSeating);
  };

  const cycleGroupForSeat = (rowKey: string, index: number) => {
    const newSeating = { ...seating };
    const currentGroup = (newSeating as any)[rowKey][index].groupId;
    let nextGroup = currentGroup + 1;
    if (nextGroup > 4) nextGroup = 1;
    (newSeating as any)[rowKey][index].groupId = nextGroup;
    (newSeating as any)[rowKey][index].label = `Nhóm ${nextGroup}`;
    setSeating(newSeating);
  };

  const swapEntireGroups = () => {
    if (swapSource === swapTarget) return;
    const newSeating = { ...seating };
    const swapLogic = (seat: any) => {
      if (seat.groupId === swapSource) {
        seat.groupId = swapTarget;
        if (seat.label === `Nhóm ${swapSource}`) seat.label = `Nhóm ${swapTarget}`;
      } else if (seat.groupId === swapTarget) {
        seat.groupId = swapSource;
        if (seat.label === `Nhóm ${swapTarget}`) seat.label = `Nhóm ${swapSource}`;
      }
    };
    newSeating.row1.forEach(swapLogic);
    newSeating.row2.forEach(swapLogic);
    setSeating(newSeating);
  };

  const handleDownload = () => {
    if (!(window as any).html2canvas) {
      alert("Đang tải công cụ, vui lòng thử lại sau giây lát...");
      return;
    }

    // 1. Tạo ID mới phức tạp
    const newId = generateComplexID(21);
    setGeneratedId(newId);

    // 2. Tắt chế độ edit (nếu có)
    const wasEditMode = isEditMode;
    setIsEditMode(false);

    // 3. Đợi render ID và layout xong thì chụp
    setTimeout(() => {
      (window as any).html2canvas(captureRef.current, {
        scale: 2, 
        useCORS: true,
        letterRendering: 1, 
        backgroundColor: "#ffffff",
        windowWidth: 1800,
        height: (captureRef.current as any)?.scrollHeight + 20 || 1200,
      }).then((canvas: any) => {
        const link = document.createElement('a');
        link.download = `so-do-lop-[${newId}].png`; // ID trong tên file
        link.href = canvas.toDataURL();
        link.click();
        
        if (wasEditMode) setIsEditMode(true);
      });
    }, 500);
  };

  const getSeatColor = (groupId: number) => {
    switch (groupId) {
      case 1: return "bg-pink-300 border-pink-400";
      case 2: return "bg-green-300 border-green-400";
      case 3: return "bg-yellow-200 border-yellow-300";
      case 4: return "bg-sky-300 border-sky-400";
      default: return "bg-gray-200";
    }
  };

  const SeatItem = ({ seat, idx, rowKey }: { seat: any; idx: number; rowKey: string }) => (
    <div 
      className={`flex-1 flex items-center border-b border-gray-500 last:border-b-0 px-2 ${getSeatColor(seat.groupId)}`}
      style={{ minHeight: '48px' }}
    >
      <span className="w-10 font-bold text-gray-900 flex-shrink-0 text-xl">{seat.num}.</span>
      
      {isEditMode ? (
        <div className="flex-1 flex gap-1 items-center">
          <input 
            type="text" 
            value={seat.label} 
            onChange={(e) => handleSeatingChange(rowKey, idx, 'label', e.target.value)}
            className="w-full bg-white/60 px-1 rounded text-lg outline-none focus:bg-white font-semibold"
          />
          <button onClick={() => cycleGroupForSeat(rowKey, idx)} className="p-1 bg-white/50 rounded hover:bg-white flex-shrink-0"><RefreshCw size={16}/></button>
        </div>
      ) : (
        <span className="flex-1 font-bold text-gray-900 leading-relaxed pb-0.5 whitespace-nowrap overflow-hidden text-ellipsis block text-xl">
          {seat.label}
        </span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-slate-900">
      
      {/* Control Panel */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
         {isEditMode && (
          <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-200 mb-2 animate-fade-in-up w-72">
            <p className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Đổi vị trí toàn nhóm</p>
            <div className="flex items-center gap-2 justify-between">
              <select 
                value={swapSource} 
                onChange={(e) => setSwapSource(parseInt(e.target.value))}
                className="border p-1.5 rounded text-base bg-gray-50"
              >
                {[1,2,3,4].map(n => <option key={n} value={n}>Nhóm {n}</option>)}
              </select>
              <ArrowRightLeft size={20} className="text-gray-400" />
              <select 
                value={swapTarget} 
                onChange={(e) => setSwapTarget(parseInt(e.target.value))}
                className="border p-1.5 rounded text-base bg-gray-50"
              >
                {[1,2,3,4].map(n => <option key={n} value={n}>Nhóm {n}</option>)}
              </select>
              <button 
                onClick={swapEntireGroups}
                className="bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 text-sm font-bold shadow-sm"
              >
                Đổi
              </button>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-4 rounded-full shadow-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all font-bold tracking-wide text-lg"
          >
            <Download size={24}/> Tải Ảnh
          </button>
          <button 
            onClick={() => setIsEditMode(!isEditMode)}
            className={`flex items-center gap-2 px-6 py-4 rounded-full shadow-xl transition-all font-bold tracking-wide text-lg ${
              isEditMode 
                ? 'bg-green-500 text-white hover:bg-green-600' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isEditMode ? <><Save size={24}/> Lưu Lại</> : <><Edit2 size={24}/> Sửa Đổi</>}
          </button>
        </div>
      </div>

      {/* VÙNG CHỤP ẢNH */}
      <div className="overflow-x-auto pb-20">
        <div 
          ref={captureRef} 
          className="bg-white shadow-2xl mx-auto p-8 relative"
          style={{ width: '1800px', minHeight: '1200px' }} 
        >
          <div className="grid grid-cols-12 gap-10 h-full"> 
            
            {/* === CỘT TRÁI: Sơ đồ vị trí === */}
            <div className="col-span-4 flex flex-col h-full">
              <h2 className="text-3xl font-bold uppercase border-b-4 border-gray-800 pb-4 mb-6 text-center tracking-widest"> 
                Vị trí ngồi chào cờ
              </h2>
              
              <div className="border-2 border-gray-800 flex-grow flex flex-col">
                <div className="grid grid-cols-2 text-center font-bold border-b-2 border-gray-800 bg-gray-100 text-2xl">
                  <div className="border-r-2 border-gray-800 p-4 flex items-center justify-center">
                    Hàng 1<br/><span className="text-lg font-normal mt-1">(sau biển lớp)</span>
                  </div>
                  <div className="p-4 flex items-center justify-center">
                    Hàng 2
                  </div>
                </div>

                <div className="flex flex-grow">
                  <div className="w-1/2 border-r-2 border-gray-800 flex flex-col">
                    {seating.row1.map((seat, idx) => (
                      <SeatItem key={seat.id} seat={seat} idx={idx} rowKey="row1" />
                    ))}
                  </div>

                  <div className="w-1/2 flex flex-col">
                    {seating.row2.map((seat, idx) => (
                      <SeatItem key={seat.id} seat={seat} idx={idx} rowKey="row2" />
                    ))}
                    <div className="flex-1 bg-gray-200 border-t border-gray-500"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* === CỘT PHẢI: Nội dung === */}
            <div className="col-span-8 flex flex-col h-full gap-8">
              
              <div className="border-2 border-gray-800 p-8 bg-yellow-50 rounded-xl shadow-sm">
                <div className="mb-4 border-b-2 border-yellow-200 pb-4">
                   {isEditMode ? (
                    <textarea 
                      className="w-full font-bold text-3xl bg-white border border-gray-300 p-3 rounded leading-normal"
                      rows={3}
                      value={rules.title}
                      onChange={(e) => setRules({...rules, title: e.target.value})}
                    />
                  ) : (
                    <h3 className="font-bold text-3xl leading-snug text-gray-900 text-justify">{rules.title}</h3> 
                  )}
                </div>
                
                <div className="space-y-3">
                  {rules.notes.map((note, idx) => (
                    <div key={idx} className="text-2xl font-medium text-gray-800 pl-6 border-l-8 border-yellow-400">
                      {isEditMode ? (
                        <input 
                          className="w-full bg-white border border-gray-300 p-2 rounded text-xl"
                          value={note}
                          onChange={(e) => {
                            const newNotes = [...rules.notes];
                            newNotes[idx] = e.target.value;
                            setRules({...rules, notes: newNotes});
                          }}
                        />
                      ) : (
                        <p className="leading-relaxed">{note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* PHẦN DANH SÁCH NHÓM */}
              <div className="flex-grow border-2 border-gray-800 grid grid-cols-2 bg-white">
                {groups.map((group, gIdx) => (
                  <div 
                    key={group.id} 
                    className={`flex flex-col
                      ${gIdx % 2 === 0 ? 'border-r-2 border-gray-800' : ''} 
                      ${gIdx < 2 ? 'border-b-2 border-gray-800' : ''}
                    `}
                  >
                    <div className="p-4 font-bold text-2xl border-b-2 border-gray-400 bg-gray-100 flex items-center justify-between">
                      <span>{group.name}</span>
                      <span className={`w-6 h-6 rounded-full border border-gray-600 ${group.color.split(' ')[0]}`}></span>
                    </div>
                    
                    <div className={`flex-grow p-6 ${group.color.replace('300', '100').replace('400', '100')} ${group.color.split(' ')[0]}/20`}>
                      <div className="flex flex-col space-y-3 h-full justify-start">
                        {group.members.map((member, mIdx) => (
                          <div key={mIdx} className="flex items-baseline gap-3 text-xl font-semibold text-gray-900 group relative">
                             <span className="w-8 text-right font-bold">{mIdx + 1}.</span>
                             {isEditMode ? (
                              <div className="flex-1 flex items-center gap-2">
                                <input 
                                  type="text" 
                                  value={member}
                                  onChange={(e) => handleMemberChange(group.id, mIdx, e.target.value)}
                                  className="w-full bg-white/80 px-2 py-1 rounded border border-gray-300 shadow-sm text-lg"
                                />
                                <button onClick={() => removeMember(group.id, mIdx)} className="text-red-500 hover:text-red-700"><Trash2 size={18}/></button>
                              </div>
                             ) : (
                               <span className="flex-1">{member}</span>
                             )}
                          </div>
                        ))}
                         {isEditMode && (
                          <div className="pl-11 pt-4">
                            <button onClick={() => addMember(group.id)} className="flex items-center gap-2 text-lg bg-white/60 hover:bg-white px-4 py-2 rounded border border-gray-400 shadow-sm">
                              <Plus size={18}/> Thêm
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Không còn hiển thị ID ở đây nữa */}
        </div>
      </div>
    </div>
  );
};

export default Home;
