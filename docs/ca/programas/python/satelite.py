from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

orbita = [(146, 95), (178, 108), (191, 140), (178, 172), (146, 185), (114, 172), (101, 140), (114, 108)]
for volta in range(2):
    for x, y in orbita:
        robot.ves_a(x, y, 35)
        robot.nota(72, 60)
