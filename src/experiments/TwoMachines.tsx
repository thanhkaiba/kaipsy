import { useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { announce } from '../components/Announcer';
import { erraticPayouts, MACHINE_COINS, steadyPayouts } from '../lib/experiments';
import { shuffle } from '../lib/random';

/** Bấm hụt chừng này lần sau đồng xu cuối thì dừng, kẻo người học bấm mãi. */
const MAX_DRY = 40;
const names = ['Máy thứ nhất', 'Máy thứ hai'];

interface Machine {
  steady: boolean;
  payouts: number[];
}

interface Played {
  steady: boolean;
  /** Số lần bấm sau đồng xu cuối cùng. null nếu người học nghỉ lúc máy còn xu. */
  dry: number | null;
}

export function TwoMachines({ onDone }: ExperimentProps) {
  const [machines] = useState<Machine[]>(() =>
    shuffle([
      { steady: true, payouts: steadyPayouts() },
      { steady: false, payouts: erraticPayouts() },
    ]),
  );
  const [started, setStarted] = useState(false);
  const [presses, setPresses] = useState(0);
  const [played, setPlayed] = useState<Played[]>([]);

  if (!started) {
    return (
      <div className="stage lab-stage">
        <p className="rule">Hai chiếc máy nhả xu</p>
        <p>
          Bạn bấm máy để lấy xu, mỗi lần bấm có thể có hoặc không. Chơi máy thứ nhất bao lâu tùy bạn. Khi không muốn bấm
          nữa, hãy chuyển sang máy thứ hai.
        </p>
        <p className="dimmed">Xu chỉ là hình vẽ. Không có số lần bấm nào là đúng hay sai.</p>
        <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
          Bắt đầu
        </button>
      </div>
    );
  }

  const index = played.length;

  if (index < machines.length) {
    const machine = machines[index];
    const last = machine.payouts[machine.payouts.length - 1];
    const coins = machine.payouts.filter((p) => p <= presses).length;
    const won = machine.payouts.includes(presses);
    const tired = presses - last >= MAX_DRY;

    const press = () => {
      const n = presses + 1;
      setPresses(n);
      announce(machine.payouts.includes(n) ? 'Được một xu.' : 'Không có xu.');
    };
    const leave = () => {
      setPlayed((p) => [...p, { steady: machine.steady, dry: presses >= last ? presses - last : null }]);
      setPresses(0);
      if (index + 1 === machines.length) onDone();
      else announce('Đã chuyển sang máy thứ hai.');
    };

    return (
      <div className="stage lab-stage" key={index}>
        <span className="trial-count">{names[index]}</span>
        <p className="coins">
          <b>{coins}</b> xu
        </p>
        <button
          type="button"
          className={index === 0 ? 'machine' : 'machine second'}
          aria-label={`Bấm ${names[index].toLowerCase()}`}
          onClick={press}
          // Giữ phím Enter sẽ bấm liên tục và làm hỏng số đếm.
          onKeyDown={(e) => e.repeat && e.preventDefault()}
          disabled={tired}
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <rect className="machine-body" x="14" y="34" width="92" height="76" rx="14" />
            <rect className="machine-slot" x="38" y="50" width="44" height="7" rx="3.5" />
            <circle className="machine-knob" cx="60" cy="84" r="13" />
            {won && (
              <g key={presses} className="machine-coin">
                <circle cx="60" cy="24" r="14" />
                <path d="M60 17v14" />
              </g>
            )}
          </svg>
        </button>
        <p className="machine-note" aria-hidden="true">
          {presses === 0 ? 'Chạm vào máy để bấm' : won ? 'Được 1 xu' : 'Không có gì'}
        </p>
        <button type="button" className="btn" onClick={leave} disabled={presses === 0}>
          {index === 0 ? 'Chuyển sang máy thứ hai' : 'Tôi dừng ở đây'}
        </button>
      </div>
    );
  }

  const steady = played.find((p) => p.steady)!.dry;
  const erratic = played.find((p) => !p.steady)!.dry;
  const complete = steady !== null && erratic !== null;
  const top = Math.max(steady ?? 0, erratic ?? 0, 1);
  const rows = [
    { name: 'Máy trả đều: lần nào cũng có xu', tone: 'tone-blue', dry: steady },
    { name: 'Máy thất thường: khoảng ba lần được một', tone: 'tone-yellow', dry: erratic },
  ];
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <h2>
          {!complete
            ? 'Bạn nghỉ khi máy vẫn còn xu'
            : erratic > steady
              ? 'Bạn bám máy thất thường lâu hơn'
              : erratic === steady
                ? 'Bạn bỏ hai máy nhanh như nhau'
                : 'Lần này bạn bám máy trả đều lâu hơn'}
        </h2>
      </div>
      <p>
        Mỗi máy nhả đúng {MACHINE_COINS} xu rồi lặng lẽ hết hẳn. Hai thanh dưới đây cho biết bạn còn bấm thêm bao nhiêu
        lần sau đồng xu cuối cùng.
      </p>
      <div className="bars">
        {rows.map((r) => (
          <div className={`bar-row ${r.tone}`} key={r.name}>
            <header>
              <span>{r.name}</span>
              <b>{r.dry === null ? 'nghỉ sớm' : `${r.dry} lần`}</b>
            </header>
            <div className="bar">
              <span style={{ width: `${((r.dry ?? 0) / top) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          {!complete && 'Vì có máy bạn chưa bấm tới lúc hết xu, lần này chưa so sánh được. Bạn có thể làm lại. '}
          Máy trả đều mà hụt một lần là bạn biết ngay có chuyện. Máy thất thường thì vốn hay hụt, nên hụt thêm vài lần
          vẫn thấy bình thường. Vì vậy người ta thường bấm tiếp lâu hơn.
        </p>
      </div>
      <p>
        Máy đánh bạc, vòng quay may mắn và việc kéo xuống để tải lại trang đều trả thưởng theo kiểu thất thường. Khi
        thấy mình nghĩ "thêm một lần nữa thôi", hãy đặt sẵn một giới hạn trước khi bắt đầu lần sau.
      </p>
      <p className="note">
        Bạn chỉ thử một lần, và việc máy nào đến trước cũng ảnh hưởng tới kết quả. Trong một nghiên cứu dùng máy đánh bạc
        mô phỏng, người chơi cũng bấm tiếp dai hơn khi trước đó được thưởng thưa hơn (James và cộng sự, 2016). Nếu bạn
        thấy khó dừng cờ bạc, hãy nói với người mình tin cậy hoặc một chuyên gia.
      </p>
    </div>
  );
}
