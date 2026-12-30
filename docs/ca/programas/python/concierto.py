from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

# Python envia les ordres d'una en una.
# Per ballar alhora, deixa les rodes en marxa i toca a sobre.
for volta in range(4):
    robot.rodes(-35, 35)
    robot.nota(60, 200)
    robot.rodes(35, -35)
    robot.nota(67, 200)
robot.frena()
