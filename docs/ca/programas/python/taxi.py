from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for viatge in range(5):
    x = random.randint(30, 270)
    y = random.randint(30, 170)
    robot.ves_a(x, y, 45)
    robot.nota(65, 120)
