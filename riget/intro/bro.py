"""Pak SolidCrafts trekantnet til WebGL. Kun nødvendigt ved en ny bro."""
from pathlib import Path
from struct import pack
from subprocess import run
from tempfile import TemporaryDirectory

HER = Path(__file__).resolve().parent
BRO = HER.parents[1] / 'grafik/proever/bro/Anloebsbro.sc'


def pak(obj):
    farver = {}
    for linje in obj.with_suffix('.mtl').read_text().splitlines():
        if linje.startswith('newmtl '):
            navn = linje.split()[1]
        if linje.startswith('Kd '):
            farver[navn] = [round(255 * float(v)) for v in linje.split()[1:]]

    punkter, normaler, data, indeks = [], [], {}, bytearray()
    for linje in obj.read_text().splitlines():
        if linje.startswith('v '):
            punkter.append([round(float(v)) for v in linje.split()[1:]])
        elif linje.startswith('vn '):
            normaler.append([round(127 * float(v)) for v in linje.split()[1:]])
        elif linje.startswith('usemtl '):
            farve = farver[linje.split()[1]]
        elif linje.startswith('f '):
            flade = linje.split()[1:]
            if len(flade) != 3:
                raise ValueError('SolidCraft skal eksportere trekanter')
            for par in flade:
                p, n = (int(t) - 1 for t in par.split('//'))
                punkt = pack('<3h3b3B', *punkter[p], *normaler[n], *farve)
                indeks.extend(pack('<H', data.setdefault(punkt, len(data))))
    return pack('<I', len(data)) + b''.join(data) + indeks


if __name__ == '__main__':
    with TemporaryDirectory() as mappe:
        fil = Path(mappe) / 'bro.obj'
        run(['solidcraft-cli', 'run', '--in', BRO, '--out', fil, '--chord', '8',
             '--flat-faces', 'compact', '--curved-faces', 'chord', '--quiet'], check=True)
        (HER / 'bro.bin').write_bytes(pak(fil))
