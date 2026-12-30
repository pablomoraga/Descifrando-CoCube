from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for vegada in range(3):
    for nota in range(60, 84, 2):      # puja
        robot.nota(nota, 40)
    for nota in range(84, 60, -2):     # baixa
        robot.nota(nota, 40)
