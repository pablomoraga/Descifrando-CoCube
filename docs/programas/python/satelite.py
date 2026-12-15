from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

orbita = [(146, 95), (178, 108), (191, 140), (178, 172), (146, 185), (114, 172), (101, 140), (114, 108)]
for vuelta in range(2):
    for x, y in orbita:
        robot.ve_a(x, y, 35)
        robot.nota(72, 60)
