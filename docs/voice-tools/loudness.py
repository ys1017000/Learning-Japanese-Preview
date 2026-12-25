# 🔊 録音 の 声（voices/*.wav）の 音量 を そろえて 大きく する（v134-p9）
#   平均 の 大きさ（RMS）を -11 dBFS に。大きい ところ は やわらかく おさえる（音 が われない）。上げる の は 最大 4倍
#   使い方（リポジトリ の 一番上 で）：python3 docs/voice-tools/loudness.py voices/*.wav
import sys, wave, numpy as np
TARGET_DB, MAX_GAIN, KNEE = -11.0, 4.0, 0.6
def process(x):
    rms = np.sqrt(np.mean(x * x)) + 1e-9
    g = min(MAX_GAIN, 10 ** ((TARGET_DB - 20 * np.log10(rms)) / 20))
    y = x * g
    a = np.abs(y); over = a > KNEE
    # KNEE より 上 は tanh で なめらか に 1.0 未満 に
    y[over] = np.sign(y[over]) * (KNEE + (0.98 - KNEE) * np.tanh((a[over] - KNEE) / (0.98 - KNEE)))
    return y, g
for f in sys.argv[1:]:
    w = wave.open(f); p = w.getparams(); d = w.readframes(p.nframes); w.close()
    if p.sampwidth != 2 or p.nchannels != 1: print('skip', f); continue
    x = np.frombuffer(d, dtype='<i2').astype(np.float64) / 32768
    y, g = process(x)
    o = wave.open(f, 'wb'); o.setparams(p); o.writeframes((np.clip(y, -1, 0.9999) * 32767).astype('<i2').tobytes()); o.close()
