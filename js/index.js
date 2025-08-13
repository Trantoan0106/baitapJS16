(function () {
      
      let intArray = [];

    
      const $ = (id) => document.getElementById(id);
      const els = {
        soNguyen: $("soNguyen"),
        loadIntArray: $("loadIntArray"),
        intArrayDisplay: $("intArrayDisplay"),
        swapIdx1: $("swapIdx1"),
        swapIdx2: $("swapIdx2"),
        btnTong: $("btnTong"),
        btnDem: $("btnDem"), 
        btnMin: $("btnMin"),
        btnMinDuong: $("btnMinDuong"),
        btnSoChan: $("btnSoChan"),
        btnSwap: $("btnSwap"),
        btnSapXep: $("btnSapXep"),
        btnSNT: $("btnSNT"),
        btnDemSoNguyen: $("btnDemSoNguyen"),
        btnAmDuong: $("btnAmDuong"),
        ketQua1: $("ketQua1"),
        ketQua2: $("ketQua2"),
        ketQua3: $("ketQua3"),
        ketQua4: $("ketQua4"),
        ketQua5: $("ketQua5"),
        ketQua6: $("ketQua6"),
        ketQua7: $("ketQua7"),
        ketQua8: $("ketQua8"),
        ketQua9: $("ketQua9"),
        ketQua10: $("ketQua10"),
        realArrayInput: $("realArrayInput"),
      };

      function renderIntArray() {
        els.intArrayDisplay.textContent = intArray.length ? `[${intArray.join(', ')}]` : '';
      }

      function clearResults() {
        [els.ketQua1, els.ketQua2, els.ketQua3, els.ketQua4, els.ketQua5, els.ketQua6, els.ketQua7, els.ketQua8, els.ketQua9, els.ketQua10]
          .forEach((el) => (el.textContent = ''));
      }

      function parseArrayFromInput(str) {
        if (!str || !str.trim()) return [];
        const parts = str.split(',').map((s) => s.trim()).filter((s) => s.length);
        const arr = parts.map((s) => Number(s));
        if (arr.some((x) => Number.isNaN(x))) return null; // invalid
        return arr;
      }

      
      function sumPositive(arr) {
        return arr.reduce((sum, v) => sum + (v > 0 ? v : 0), 0);
      }

      function countPositive(arr) {
        return arr.reduce((c, v) => c + (v > 0 ? 1 : 0), 0);
      }

      function minMang(arr) {
        if (!arr.length) return null;
        let min = arr[0];
        for (let i = 1; i < arr.length; i++) if (arr[i] < min) min = arr[i];
        return min;
      }

      function minPositive(arr) {
        let min = Infinity;
        for (const v of arr) if (v > 0 && v < min) min = v;
        return min === Infinity ? null : min;
      }

      function chanFinal(arr) {
        for (let i = arr.length - 1; i >= 0; i--) {
          const v = arr[i];
          if (Number.isInteger(v) && v % 2 === 0) return v;
        }
        return -1;
      }

      function swap(i, j, arr) {
        if (
          !Number.isInteger(i) || !Number.isInteger(j) ||
          i < 0 || j < 0 || i >= arr.length || j >= arr.length
        ) {
          return false;
        }
        [arr[i], arr[j]] = [arr[j], arr[i]];
        return true;
      }

      function sapXep(arr) {
        arr.sort((a, b) => a - b);
        return arr;
      }

      function checkSNT(n) {
        if (!Number.isInteger(n) || n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;
        const limit = Math.floor(Math.sqrt(n));
        for (let i = 3; i <= limit; i += 2) if (n % i === 0) return false;
        return true;
      }

      function sntDauTien(arr) {
        for (const v of arr) if (checkSNT(v)) return v;
        return -1;
      }

      function countInteger(arr) {
        return arr.filter((v) => Number.isInteger(v)).length;
      }

      function checkAmDuong(arr) {
        const pos = arr.filter((v) => v > 0).length;
        const neg = arr.filter((v) => v < 0).length;
        if (pos > neg) return `Số dương nhiều hơn: ${pos} > ${neg}`;
        if (neg > pos) return `Số âm nhiều hơn: ${neg} > ${pos}`;
        return `Số dương và số âm bằng nhau: ${pos} = ${neg}`;
      }

      
      els.loadIntArray.addEventListener('click', () => {
        const arr = parseArrayFromInput(els.soNguyen.value);
        if (arr === null) {
          alert('Vui lòng nhập các số hợp lệ, cách nhau bằng dấu phẩy.');
          return;
        }
        intArray = arr.slice();
        renderIntArray();
        clearResults();
      });

      els.btnTong.addEventListener('click', () => {
        els.ketQua1.textContent = sumPositive(intArray);
      });

      els.btnDem.addEventListener('click', () => {
        els.ketQua2.textContent = countPositive(intArray);
      });

      els.btnMin.addEventListener('click', () => {
        const v = minMang(intArray);
        els.ketQua3.textContent = v === null ? 'Mảng rỗng' : v;
      });

      els.btnMinDuong.addEventListener('click', () => {
        const v = minPositive(intArray);
        els.ketQua4.textContent = v === null ? 'Không có số dương' : v;
      });

      els.btnSoChan.addEventListener('click', () => {
        els.ketQua5.textContent = chanFinal(intArray);
      });

      els.btnSwap.addEventListener('click', () => {
        const i = Number(els.swapIdx1.value);
        const j = Number(els.swapIdx2.value);
        if (!swap(i, j, intArray)) {
          els.ketQua6.textContent = 'Vị trí không hợp lệ';
          return;
        }
        els.ketQua6.textContent = intArray.join(', ');
        renderIntArray();
      });

      els.btnSapXep.addEventListener('click', () => {
        sapXep(intArray);
        els.ketQua7.textContent = intArray.join(', ');
        renderIntArray();
      });

      els.btnSNT.addEventListener('click', () => {
        els.ketQua8.textContent = sntDauTien(intArray);
      });

      els.btnDemSoNguyen.addEventListener('click', () => {
        const arr = parseArrayFromInput(els.realArrayInput.value);
        if (arr === null) {
          alert('Vui lòng nhập các số hợp lệ, cách nhau bằng dấu phẩy.');
          return;
        }
        els.ketQua9.textContent = countInteger(arr);
      });

      els.btnAmDuong.addEventListener('click', () => {
        els.ketQua10.textContent = checkAmDuong(intArray);
      });

      
      window.resetAll = function resetAll() {
        intArray = [];
        els.soNguyen.value = '';
        els.swapIdx1.value = '';
        els.swapIdx2.value = '';
        els.realArrayInput.value = '';
        renderIntArray();
        clearResults();
      };
    })();